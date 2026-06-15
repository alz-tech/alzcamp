exports.requireAuth = (req, res, next) => {
  if (!req.session.userId) return res.redirect('/auth/login');
  next();
};
exports.requireQuiz = (req, res, next) => {
  if (!req.session.completedQuiz) return res.redirect('/quiz');
  next();
};
exports.guestOnly = (req, res, next) => {
  if (req.session.userId) return res.redirect('/dashboard');
  next();
};
