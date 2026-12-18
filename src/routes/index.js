const { Router } = require('express');
const authRouter = require('./auth');
const flowersRouter = require('./flowers');

const router = Router();

router.use('/auth', authRouter);
router.use('/flowers', flowersRouter);

module.exports = router;
