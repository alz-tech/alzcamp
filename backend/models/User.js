const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  async create({ fullName, email, phone, password }) {
    const hash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (full_name, email, phone, password)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [fullName, email, phone, hash]
    );
    return rows[0];
  },

  async findByEmail(email) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );
    return rows[0] || null;
  },

  async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE id = $1', [id]
    );
    return rows[0] || null;
  },

  async updateQuiz(id, path, level) {
    await pool.query(
      `UPDATE users SET path=$1, level=$2, joined_whatsapp=TRUE,
       completed_quiz=TRUE WHERE id=$3`,
      [path, level, id]
    );
  },

  async updateProgress(id, course, percent) {
    await pool.query(
      `UPDATE users SET progress = progress || $1::jsonb,
       last_active=NOW() WHERE id=$2`,
      [JSON.stringify({ [course]: percent }), id]
    );
  },

  async comparePassword(plain, hash) {
    return bcrypt.compare(plain, hash);
  }
};

module.exports = User;
