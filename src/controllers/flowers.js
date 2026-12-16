const flowersService = require('../services/flowers');

async function list(req, res) {
  res.json(await flowersService.list(req.validated.query));
}

async function listMine(req, res) {
  res.json(await flowersService.listBySeller(req.user.id, req.validated.query));
}

async function getOne(req, res) {
  res.json(await flowersService.getOne(req.validated.params.id));
}

async function create(req, res) {
  const flower = await flowersService.create(req.validated.body, req.user.id);
  res.status(201).json(flower);
}

async function update(req, res) {
  const flower = await flowersService.update(req.validated.params.id, req.user.id, req.validated.body);
  res.json(flower);
}

async function remove(req, res) {
  await flowersService.remove(req.validated.params.id, req.user.id);
  res.status(204).end();
}

module.exports = { list, listMine, getOne, create, update, remove };
