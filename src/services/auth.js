const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const { HttpError } = require('../middlewares/errors');

const SALT_ROUNDS = 10;

const signToken = (user) =>
  jwt.sign({}, env.jwtSecret, { subject: user.id, expiresIn: env.jwtExpiresIn });

async function register({ pseudo, email, password }) {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ pseudo, email, password: hashedPassword });
  return { user, token: signToken(user) };
}

async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  const isValid = user && (await bcrypt.compare(password, user.password));

  if (!isValid) throw new HttpError(401, 'Invalid email or password');

  return { user, token: signToken(user) };
}

module.exports = { register, login };
