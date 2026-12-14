const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { HttpError } = require('./errors');

function authenticate(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Authentication required'));
  }

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    return next(new HttpError(401, 'Invalid or expired token'));
  }

  req.user = { id: payload.sub };
  next();
}

module.exports = authenticate;
