const express = require('express');
const cors = require('cors');

// Import routes
const setupRoutes = require('./api/routes/setupRoutes');
const gameRoutes = require('./api/routes/gameRoutes');
const studentRoutes = require('./api/routes/studentRoutes');
const teamRoutes = require('./api/routes/teamRoutes');
const teacherRoutes = require('./api/routes/teacherRoutes');
const matchRoutes = require('./api/routes/matchRoutes');
const authRoutes = require('./api/routes/authRoutes');
const bracketRoutes = require('./api/routes/bracketRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/setup', setupRoutes);
app.use('/games', gameRoutes);
app.use('/students', studentRoutes);
app.use('/teams', teamRoutes);
app.use('/teachers', teacherRoutes);
app.use('/matches', matchRoutes);
app.use('/auth', authRoutes);
app.use('/bracket', bracketRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Benvenuto nel server API del Torneo E-Sport!');
});

module.exports = app;
