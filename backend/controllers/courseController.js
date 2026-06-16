const htmlCourse = require('../data/html-course');
const jsCourse = require('../data/js-course');
const Progress = require('../models/Progress');
const User = require('../models/User');

const COURSES = {
  'html': htmlCourse,
  'javascript': jsCourse
};

// Quiz data keyed by course slug — every 3 pages, index 2, 5, 8, 11...
const LESSON_QUIZZES = {
  html: {
    2: {
      question: 'Which tag is used to make text bold in HTML?',
      options: ['<b>', '<bold>', '<strong>', 'Both A and C'],
      answer: 3
    },
    5: {
      question: 'What does the <a> tag do in HTML?',
      options: ['Makes text italic', 'Creates a link', 'Adds an image', 'Creates a list'],
      answer: 1
    },
    8: {
      question: 'Which HTML attribute sets the image source?',
      options: ['href', 'link', 'src', 'url'],
      answer: 2
    },
    11: {
      question: 'What is the correct HTML for an ordered list?',
      options: ['<ul>', '<ol>', '<list>', '<li>'],
      answer: 1
    },
    14: {
      question: 'Which tag creates a table row?',
      options: ['<td>', '<th>', '<tr>', '<table>'],
      answer: 2
    },
    17: {
      question: 'What does <head> contain?',
      options: ['Visible page content', 'Meta info about the page', 'Navigation links', 'Footer content'],
      answer: 1
    }
  },
  javascript: {
    2: {
      question: 'Which keyword declares a variable that cannot be reassigned?',
      options: ['var', 'let', 'const', 'set'],
      answer: 2
    },
    5: {
      question: 'What does console.log() do?',
      options: ['Shows a popup', 'Writes to the browser console', 'Saves a file', 'Sends a request'],
      answer: 1
    },
    8: {
      question: 'Which symbol is used for strictly equal comparison?',
      options: ['==', '=', '===', '!='],
      answer: 2
    },
    11: {
      question: 'What method adds an item to the end of an array?',
      options: ['.add()', '.append()', '.push()', '.insert()'],
      answer: 2
    },
    13: {
      question: 'What does addEventListener("click", fn) do?',
      options: ['Creates a button', 'Waits for a click then runs fn', 'Removes an element', 'Changes color on click'],
      answer: 1
    }
  }
};

exports.getDashboard = async (req, res) => {
  const userId = req.session.userId;
  const user = await User.findById(userId);
  const enrollments = await Progress.getUserEnrollments(userId);

  // Only show courses the user has actually started
  const startedCards = await Promise.all(
    enrollments.map(async (enrollment) => {
      const course = COURSES[enrollment.course_slug];
      if (!course) return null;
      const completed = await Progress.getCompletedCount(userId, course.slug);
      const pct = Math.round((completed / course.totalPages) * 100);
      return { ...course, enrolled: true, completedPages: completed, percent: pct };
    })
  );

  const courseCards = startedCards.filter(Boolean);

  // Aggregate stats
  const totalCompleted = courseCards.reduce((s, c) => s + c.completedPages, 0);
  const totalPages = courseCards.reduce((s, c) => s + c.totalPages, 0);

  res.render('pages/dashboard', {
    name: user.full_name,
    streak: user.streak || 0,
    courseCards,
    totalCompleted,
    totalPages,
    allCourses: Object.values(COURSES)
  });
};

exports.getAllCourses = async (req, res) => {
  const userId = req.session.userId;
  const enrollments = await Progress.getUserEnrollments(userId);

  const allCourses = await Promise.all(
    Object.values(COURSES).map(async (course) => {
      const enrollment = enrollments.find(e => e.course_slug === course.slug);
      const completed = enrollment ? await Progress.getCompletedCount(userId, course.slug) : 0;
      const pct = enrollment ? Math.round((completed / course.totalPages) * 100) : 0;
      return { ...course, enrolled: !!enrollment, completedPages: completed, percent: pct };
    })
  );

  res.render('pages/all-courses', { allCourses });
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

  // Determine if there's a lesson quiz at this page index
  const lessonQuiz = (LESSON_QUIZZES[courseSlug] || {})[page.index] || null;

  res.render('pages/course-page', {
    course,
    page,
    progressMap,
    overallPct,
    completedCount,
    lessonQuiz: lessonQuiz ? JSON.stringify(lessonQuiz) : 'null'
  });
};

exports.getCodeEditor = async (req, res) => {
  const { courseSlug } = req.params;
  const course = COURSES[courseSlug] || COURSES['html'];
  res.render('pages/code-editor', { course });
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
