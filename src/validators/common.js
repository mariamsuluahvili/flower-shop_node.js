const { z } = require('zod');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id');

const idParams = z.object({ id: objectId });

module.exports = { objectId, idParams };
