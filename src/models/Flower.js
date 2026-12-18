const { Schema, model } = require('mongoose');
const { CATEGORIES, COLORS, FLOWER_STATUSES } = require('../config/constants');

const flowerSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    category: { type: String, enum: CATEGORIES, required: true, index: true },
    color: { type: String, enum: COLORS, required: true, index: true },
    price: { type: Number, required: true, min: 0, index: true },
    status: { type: String, enum: FLOWER_STATUSES, default: 'for_sale' },
    seller: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

flowerSchema.index({ title: 'text', description: 'text' });

module.exports = model('Flower', flowerSchema);
