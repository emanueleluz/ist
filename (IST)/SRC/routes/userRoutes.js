const router = require('express').Router();
const ctrl = require('../controllers/userController');
const auth = require('../middlewares/auth');

router.post('/users', ctrl.register);
router.post('/users/login', ctrl.login);
router.get('/users/me', auth, ctrl.profile);

module.exports = router;