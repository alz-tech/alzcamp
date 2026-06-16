const pool = require('./db');

const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      phone VARCHAR(20) NOT NULL,
      password VARCHAR(255) NOT NULL,
      path VARCHAR(20) DEFAULT NULL,
      level VARCHAR(20) DEFAULT NULL,
      joined_whatsapp BOOLEAN DEFAULT FALSE,
      completed_quiz BOOLEAN DEFAULT FALSE,
      progress JSONB DEFAULT '{}',
      certificates JSONB DEFAULT '[]',
      streak INTEGER DEFAULT 0,
      last_active TIMESTAMP DEFAULT NOW(),
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS session (
      sid VARCHAR NOT NULL COLLATE "default",
      sess JSON NOT NULL,
      expire TIMESTAMP(6) NOT NULL,
      CONSTRAINT session_pkey PRIMARY KEY (sid)
    );

    CREATE TABLE IF NOT EXISTS lesson_progress (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      course_slug VARCHAR(50) NOT NULL,
      topic_slug VARCHAR(80) NOT NULL,
      step_index INTEGER NOT NULL DEFAULT 0,
      completed BOOLEAN DEFAULT FALSE,
      completed_at TIMESTAMP,
      UNIQUE(user_id, course_slug, topic_slug)
    );

    CREATE TABLE IF NOT EXISTS course_enrollments (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      course_slug VARCHAR(50) NOT NULL,
      enrolled_at TIMESTAMP DEFAULT NOW(),
      completed BOOLEAN DEFAULT FALSE,
      completed_at TIMESTAMP,
      certificate_url VARCHAR(255),
      UNIQUE(user_id, course_slug)
    );
  `);
  console.log('✅ Tables ready');
};

module.exports = initDB;
