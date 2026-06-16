const router = require('express').Router();
const { requireAuth, requireQuiz, guestOnly } = require('../middleware/auth');
const quizCtrl = require('../controllers/quizController');
const courseCtrl = require('../controllers/courseController');

router.get('/', (req, res) => res.render('pages/home', { user: req.session.userId || null }));
router.get('/join-community', requireAuth, quizCtrl.getJoinCommunity);
router.get('/quiz', requireAuth, quizCtrl.getQuiz);
router.post('/quiz', requireAuth, quizCtrl.postQuiz);
router.get('/dashboard', requireAuth, requireQuiz, courseCtrl.getDashboard);

// Course routes
router.get('/learn/:courseSlug', requireAuth, requireQuiz, (req, res) => {
  const slugMap = { 'html': 'html' };
  const s = slugMap[req.params.courseSlug] || req.params.courseSlug;
  res.redirect(`/learn/${s}/intro`);
});
router.get('/learn/:courseSlug/:pageSlug', requireAuth, requireQuiz, courseCtrl.getCoursePage);
router.post('/api/progress/done', requireAuth, courseCtrl.postMarkDone);

module.exports = router;
