const { Router } = require('express');
const controller = require('../controllers/orders');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { createBody, listQuery } = require('../validators/orders');

const router = Router();

router.use(authenticate);

router.post('/', validate({ body: createBody }), controller.create);
router.get('/', validate({ query: listQuery }), controller.list);

module.exports = router;
