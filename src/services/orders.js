const Flower = require('../models/Flower');
const Order = require('../models/Order');
const { HttpError } = require('../middlewares/errors');

async function create(flowerId, buyerId) {
  const flower = await Flower.findById(flowerId);

  if (!flower) throw new HttpError(404, 'Flower not found');
  if (flower.seller.equals(buyerId)) throw new HttpError(403, 'You cannot buy your own listing');

  const reserved = await Flower.findOneAndUpdate(
    { _id: flowerId, status: 'for_sale' },
    { status: 'sold' },
  );
  if (!reserved) throw new HttpError(409, 'This listing is already sold');

  try {
    return await Order.create({
      flower: flower._id,
      buyer: buyerId,
      seller: flower.seller,
      price: flower.price,
    });
  } catch (err) {
    await Flower.updateOne({ _id: flowerId }, { status: 'for_sale' });
    throw err;
  }
}

const list = (userId, role) =>
  Order.find({ [role]: userId })
    .sort({ createdAt: -1 })
    .populate('flower', 'title category color')
    .populate('buyer', 'pseudo')
    .populate('seller', 'pseudo');

module.exports = { create, list };
