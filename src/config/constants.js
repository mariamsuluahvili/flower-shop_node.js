const CATEGORIES = ['roses', 'tulips', 'lilies', 'orchids', 'sunflowers', 'bouquets', 'potted_plants', 'other'];
const COLORS = ['red', 'pink', 'white', 'yellow', 'purple', 'orange', 'mixed'];
const FLOWER_STATUSES = ['for_sale', 'sold'];
const ORDER_ROLES = ['buyer', 'seller'];

const FLOWER_SORTS = {
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 },
};

module.exports = { CATEGORIES, COLORS, FLOWER_STATUSES, ORDER_ROLES, FLOWER_SORTS };
