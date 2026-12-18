const ordersService = require('../services/orders');

async function create(req, res) {
  const order = await ordersService.create(req.validated.body.flowerId, req.user.id);
  res.status(201).json(order);
}

async function list(req, res) {
  res.json(await ordersService.list(req.user.id, req.validated.query.role));
}

module.exports = { create, list };
