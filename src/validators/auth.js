const { z } = require('zod');

const email = z.string().trim().toLowerCase().email();

const registerBody = z.object({
  pseudo: z.string().trim().min(3).max(30),
  email,
  password: z.string().min(8).max(72),
});

const loginBody = z.object({
  email,
  password: z.string().min(1),
});

module.exports = { registerBody, loginBody };
