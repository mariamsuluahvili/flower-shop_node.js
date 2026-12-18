const { HttpError } = require('./errors');

const formatIssues = (error) =>
  error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message }));

const validate = (schemas) => (req, res, next) => {
  const validated = {};

  for (const [part, schema] of Object.entries(schemas)) {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      return next(new HttpError(400, 'Validation failed', formatIssues(result.error)));
    }

    validated[part] = result.data;
  }

  req.validated = validated;
  next();
};

module.exports = validate;
