const htmlCourse = require('../data/html-course');
const Progress = require('../models/Progress');
const User = require('../models/User');

const COURSES = { 'html': htmlCourse };

exports.getDashboard = async (req, res) => {
  const userId = req.session.userId;
  const user = await User.findById(userId);
  const enrollments = await Progress.getUserEnrollments(userId);

  const courseCards = await Promise.all(
    Object.values(COURSES).map(async (course) => {
      const enrolled = enrollments.find(e => e.course_slug === course.slug);
      const completed = await Progress.getCompletedCount(userId, course.slug);
      const pct = enrolled ? Math.round((completed / course.totalPages) * 100) : 0;
      return { ...course, enrolled: !!enrolled, completedPages: completed, percent: pct };
    })
  );

  res.render('pages/dashboard', {
    name: user.full_name,
    streak: user.streak || 0,
    courseCards
  });
};

exports.getCoursePage = async (req, res) => {
  const { courseSlug, pageSlug } = req.params;
  const course = COURSES[courseSlug];
  if (!course) return res.redirect('/dashboard');

  const userId = req.session.userId;
  await Progress.enroll(userId, courseSlug);
  await Progress.updateStreak(userId);

  const page = course.pageMap[pageSlug];
  if (!page) return res.redirect(`/learn/${courseSlug}/${course.pages[0].slug}`);

  const progressMap = await Progress.getCourseProgress(userId, courseSlug);
  const completedCount = Object.values(progressMap).filter(p => p.completed).length;
  const overallPct = Math.round((completedCount / course.totalPages) * 100);

  res.render('pages/course-page', {
    course,
    page,
    progressMap,
    overallPct,
    completedCount
  });
};

exports.postMarkDone = async (req, res) => {
  const { courseSlug, pageSlug } = req.body;
  const userId = req.session.userId;
  const course = COURSES[courseSlug];
  if (!course) return res.json({ success: false });

  await Progress.completeTopic(userId, courseSlug, pageSlug);
  const count = await Progress.getCompletedCount(userId, courseSlug);
  const pct = Math.round((count / course.totalPages) * 100);
  res.json({ success: true, completedCount: count, percent: pct });
};
