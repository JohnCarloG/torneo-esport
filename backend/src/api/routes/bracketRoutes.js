const express = require('express');
const router = express.Router();
const bracketController = require('../controllers/bracketController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /bracket/:game_id - Get bracket for a specific game
router.get('/:game_id', authMiddleware, bracketController.getBracketByGameId); // Apply authMiddleware

module.exports = router;
