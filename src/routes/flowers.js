const { Router } = require('express');
const controller = require('../controllers/flowers');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { idParams } = require('../validators/common');
const { createBody, updateBody, listQuery } = require('../validators/flowers');

const router = Router();

router.get('/', validate({ query: listQuery }), controller.list);
router.get('/mine', authenticate, validate({ query: listQuery }), controller.listMine);
router.get('/:id', validate({ params: idParams }), controller.getOne);
router.post('/', authenticate, validate({ body: createBody }), controller.create);
router.patch('/:id', authenticate, validate({ params: idParams, body: updateBody }), controller.update);
router.delete('/:id', authenticate, validate({ params: idParams }), controller.remove);

module.exports = router;
