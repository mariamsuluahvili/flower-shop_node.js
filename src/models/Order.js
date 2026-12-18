const { Schema, model } = require('mongoose');

const orderSchema = new Schema(
  {
    flower: { type: Schema.Types.ObjectId, ref: 'Flower', required: true, unique: true },
    buyer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    seller: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    price: { type: Number, required: true, min: 0 },
  },
  { timestamps: true, versionKey: false },
);

module.exports = model('Order', orderSchema);
