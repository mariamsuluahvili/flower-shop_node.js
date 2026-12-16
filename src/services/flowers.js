const Flower = require('../models/Flower');
const { FLOWER_SORTS } = require('../config/constants');
const { HttpError } = require('../middlewares/errors');

function buildFilters({ q, category, color, status, seller, minPrice, maxPrice }) {
  const filters = {};

  if (q) filters.$text = { $search: q };
  if (category) filters.category = category;
  if (color) filters.color = color;
  if (status) filters.status = status;
  if (seller) filters.seller = seller;

  if (minPrice !== undefined || maxPrice !== undefined) {
    filters.price = {};
    if (minPrice !== undefined) filters.price.$gte = minPrice;
    if (maxPrice !== undefined) filters.price.$lte = maxPrice;
  }

  return filters;
}

async function list(query) {
  const { sort, page, limit } = query;
  const filters = buildFilters(query);

  const [items, total] = await Promise.all([
    Flower.find(filters)
      .sort(FLOWER_SORTS[sort])
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('seller', 'pseudo'),
    Flower.countDocuments(filters),
  ]);

  return { items, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}

const listBySeller = (sellerId, query) => list({ ...query, seller: sellerId });

async function getOne(id) {
  const flower = await Flower.findById(id).populate('seller', 'pseudo');
  if (!flower) throw new HttpError(404, 'Flower not found');
  return flower;
}

const create = (data, sellerId) => Flower.create({ ...data, seller: sellerId });

async function findEditable(id, userId) {
  const flower = await Flower.findById(id);

  if (!flower) throw new HttpError(404, 'Flower not found');
  if (!flower.seller.equals(userId)) throw new HttpError(403, 'You can only manage your own listings');
  if (flower.status === 'sold') throw new HttpError(409, 'A sold listing can no longer be changed');

  return flower;
}

async function update(id, userId, data) {
  const flower = await findEditable(id, userId);
  flower.set(data);
  return flower.save();
}

async function remove(id, userId) {
  const flower = await findEditable(id, userId);
  await flower.deleteOne();
}

module.exports = { list, listBySeller, getOne, create, update, remove };
