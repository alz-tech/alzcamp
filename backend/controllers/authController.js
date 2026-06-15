const User = require('../models/User');

exports.getSignup = (req, res) => res.render('pages/signup', { error: null });
exports.getLogin = (req, res) => res.render('pages/login', { error: null });

exports.postSignup = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    const exists = await User.findByEmail(email);
    if (exists) return res.render('pages/signup', { error: 'Email already registered' });
    const user = await User.create({ fullName, email, phone, password });
    req.session.userId = user.id;
    req.session.fullName = user.full_name;
    res.redirect('/join-community');
  } catch (err) {
    console.error(err);
    res.render('pages/signup', { error: 'Something went wrong. Try again.' });
  }
};

exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await User.comparePassword(password, user.password)))
      return res.render('pages/login', { error: 'Invalid email or password' });
    req.session.userId = user.id;
    req.session.fullName = user.full_name;
    req.session.completedQuiz = user.completed_quiz;
    res.redirect(user.completed_quiz ? '/dashboard' : '/join-community');
  } catch (err) {
    console.error(err);
    res.render('pages/login', { error: 'Something went wrong. Try again.' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/');
};
