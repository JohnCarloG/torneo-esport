const express = require('express');
const router = express.Router();
const teamsController = require('../controllers/teamsController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /teams - Get all teams
router.get('/', authMiddleware, teamsController.getAllTeams);

// POST /teams - Create a new team
router.post('/', authMiddleware, teamsController.createTeam);

// GET /teams/:id - Get a single team by ID
router.get('/:id', authMiddleware, teamsController.getTeamById);

// PUT /teams/:id - Update a team by ID
router.put('/:id', authMiddleware, teamsController.updateTeam);

// DELETE /teams/:id - Delete a team by ID
router.delete('/:id', authMiddleware, teamsController.deleteTeam);

module.exports = router;