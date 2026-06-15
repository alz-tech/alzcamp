const User = require('../models/User');

exports.getJoinCommunity = (req, res) => res.render('pages/join-community', {
  waLink: process.env.WHATSAPP_LINK || '#'
});

exports.getQuiz = (req, res) => res.render('pages/quiz');

exports.postQuiz = async (req, res) => {
  try {
    const { path, level } = req.body;
    await User.updateQuiz(req.session.userId, path, level);
    req.session.completedQuiz = true;
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    res.redirect('/quiz');
  }
};
