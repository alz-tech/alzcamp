const pool = require('../config/db');

const Progress = {
  async getCourseProgress(userId, courseSlug) {
    const { rows } = await pool.query(
      `SELECT topic_slug, step_index, completed, completed_at
       FROM lesson_progress WHERE user_id=$1 AND course_slug=$2`,
      [userId, courseSlug]
    );
    const map = {};
    for (const r of rows) map[r.topic_slug] = r;
    return map;
  },

  async completeTopic(userId, courseSlug, pageSlug) {
    await pool.query(
      `INSERT INTO lesson_progress (user_id, course_slug, topic_slug, step_index, completed, completed_at)
       VALUES ($1,$2,$3,999,TRUE,NOW())
       ON CONFLICT (user_id, course_slug, topic_slug)
       DO UPDATE SET completed=TRUE, completed_at=NOW()`,
      [userId, courseSlug, pageSlug]
    );
  },

  async getCompletedCount(userId, courseSlug) {
    const { rows } = await pool.query(
      `SELECT COUNT(*) as cnt FROM lesson_progress
       WHERE user_id=$1 AND course_slug=$2 AND completed=TRUE`,
      [userId, courseSlug]
    );
    return parseInt(rows[0].cnt);
  },

  async enroll(userId, courseSlug) {
    await pool.query(
      `INSERT INTO course_enrollments (user_id, course_slug)
       VALUES ($1,$2) ON CONFLICT DO NOTHING`,
      [userId, courseSlug]
    );
  },

  async getUserEnrollments(userId) {
    const { rows } = await pool.query(
      `SELECT course_slug, enrolled_at, completed
       FROM course_enrollments WHERE user_id=$1 ORDER BY enrolled_at DESC`,
      [userId]
    );
    return rows;
  },

  async updateStreak(userId) {
    await pool.query(
      `UPDATE users SET
         streak = CASE
           WHEN DATE(last_active) = CURRENT_DATE - INTERVAL '1 day' THEN streak + 1
           WHEN DATE(last_active) = CURRENT_DATE THEN streak
           ELSE 1
         END,
         last_active = NOW()
       WHERE id=$1`,
      [userId]
    );
  }
};

module.exports = Progress;
