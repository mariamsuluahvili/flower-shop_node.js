const { Router } = require('express');
const controller = require('../controllers/auth');
const validate = require('../middlewares/validate');
const { registerBody, loginBody } = require('../validators/auth');

const router = Router();

router.post('/register', validate({ body: registerBody }), controller.register);
router.post('/login', validate({ body: loginBody }), controller.login);

module.exports = router;
