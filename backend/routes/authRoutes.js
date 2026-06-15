const router = require('express').Router();
const ctrl = require('../controllers/authController');
const { guestOnly } = require('../middleware/auth');

router.get('/signup', guestOnly, ctrl.getSignup);
router.post('/signup', guestOnly, ctrl.postSignup);
router.get('/login', guestOnly, ctrl.getLogin);
router.post('/login', guestOnly, ctrl.postLogin);
router.get('/logout', ctrl.logout);

module.exports = router;
