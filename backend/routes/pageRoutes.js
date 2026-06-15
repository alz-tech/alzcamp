const router = require('express').Router();
const { requireAuth, requireQuiz, guestOnly } = require('../middleware/auth');
const quizCtrl = require('../controllers/quizController');

router.get('/', (req, res) => res.render('pages/home', { user: req.session.userId || null }));
router.get('/join-community', requireAuth, quizCtrl.getJoinCommunity);
router.get('/quiz', requireAuth, quizCtrl.getQuiz);
router.post('/quiz', requireAuth, quizCtrl.postQuiz);
router.get('/dashboard', requireAuth, requireQuiz, (req, res) =>
  res.render('pages/dashboard', { name: req.session.fullName }));

module.exports = router;
