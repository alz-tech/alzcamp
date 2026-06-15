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
  `);
  console.log('✅ Tables ready');
};

module.exports = initDB;
