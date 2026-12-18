const { z } = require('zod');
const { ORDER_ROLES } = require('../config/constants');
const { objectId } = require('./common');

const createBody = z.object({ flowerId: objectId });

const listQuery = z.object({ role: z.enum(ORDER_ROLES).default('buyer') });

module.exports = { createBody, listQuery };
