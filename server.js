require('dotenv').config();
const express = require('express');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const pool = require('./backend/config/db');
const initDB = require('./backend/config/init');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Init DB tables
initDB().catch(console.error);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'frontend/views'));
app.use(express.static(path.join(__dirname, 'frontend/public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  store: new pgSession({ pool, tableName: 'session' }),
  secret: process.env.SESSION_SECRET || 'alzcamp_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

app.use('/', require('./backend/routes/pageRoutes'));
app.use('/auth', require('./backend/routes/authRoutes'));
app.use('/api', require('./backend/routes/apiRoutes'));

app.listen(PORT, () => console.log(`🏕️ ALZ CodeCamp running on http://localhost:${PORT}`));
