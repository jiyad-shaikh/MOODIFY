const {Router} = require('express');
const router = Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', authController.register);

router.post('/login', authController.login);

router.get('/getMe',  authMiddleware.authUser, authController.getMe);

router.get('/logout', authController.logout);

module.exports = router;