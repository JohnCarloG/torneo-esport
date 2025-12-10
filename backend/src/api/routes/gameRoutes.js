const express = require('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /games - Get all games
router.get('/', authMiddleware, gamesController.getAllGames);

// POST /games - Create a new game
router.post('/', authMiddleware, gamesController.createGame);

// GET /games/:id - Get a single game by ID
router.get('/:id', authMiddleware, gamesController.getGameById);

// PUT /games/:id - Update a game by ID
router.put('/:id', authMiddleware, gamesController.updateGame);

// DELETE /games/:id - Delete a game by ID
router.delete('/:id', authMiddleware, gamesController.deleteGame);

module.exports = router;
