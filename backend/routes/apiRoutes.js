const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const User = require('../models/User');

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.session.userId);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const { password, ...safe } = user;
  res.json(safe);
});

router.post('/progress', requireAuth, async (req, res) => {
  const { course, percent } = req.body;
  await User.updateProgress(req.session.userId, course, percent);
  res.json({ success: true });
});

module.exports = router;
