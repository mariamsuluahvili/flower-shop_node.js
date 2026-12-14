class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const notFound = (req, res, next) => {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

function toHttpError(err) {
  if (err instanceof HttpError) return err;

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map(({ path, message }) => ({ field: path, message }));
    return new HttpError(400, 'Validation failed', details);
  }

  if (err.name === 'CastError') return new HttpError(400, `Invalid value for ${err.path}`);

  if (err.code === 11000) {
    const [field = 'value'] = Object.keys(err.keyPattern ?? {});
    return new HttpError(409, `Duplicate ${field}`);
  }

  if (err.type === 'entity.parse.failed') return new HttpError(400, 'Malformed JSON body');

  return null;
}

function errorHandler(err, req, res, next) {
  const httpError = toHttpError(err);

  if (!httpError) {
    console.error(err);
    return res.status(500).json({ error: { message: 'Internal server error' } });
  }

  res.status(httpError.status).json({
    error: { message: httpError.message, details: httpError.details },
  });
}

module.exports = { HttpError, notFound, errorHandler };
