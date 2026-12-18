const { z } = require('zod');
const { CATEGORIES, COLORS, FLOWER_STATUSES, FLOWER_SORTS } = require('../config/constants');
const { objectId } = require('./common');

const createBody = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().max(1000).optional(),
  category: z.enum(CATEGORIES),
  color: z.enum(COLORS),
  price: z.number().positive(),
});

const updateBody = createBody
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required');

const listQuery = z
  .object({
    q: z.string().trim().min(1).optional(),
    category: z.enum(CATEGORIES).optional(),
    color: z.enum(COLORS).optional(),
    status: z.enum(FLOWER_STATUSES).optional(),
    seller: objectId.optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    sort: z.enum(Object.keys(FLOWER_SORTS)).default('newest'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  .refine(
    ({ minPrice, maxPrice }) => minPrice === undefined || maxPrice === undefined || minPrice <= maxPrice,
    { message: 'minPrice must not be greater than maxPrice', path: ['minPrice'] },
  );

module.exports = { createBody, updateBody, listQuery };
