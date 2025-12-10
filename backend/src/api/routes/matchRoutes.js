const express = require('express');
const router = express.Router();
const matchesController = require('../controllers/matchesController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /matches - Get all matches
router.get('/', authMiddleware, matchesController.getAllMatches);

// POST /matches - Create a new match
router.post('/', authMiddleware, matchesController.createMatch);

// GET /matches/:id - Get a single match by ID
router.get('/:id', authMiddleware, matchesController.getMatchById);

// PUT /matches/:id - Update a match by ID
router.put('/:id', authMiddleware, matchesController.updateMatch);

// DELETE /matches/:id - Delete a match by ID
router.delete('/:id', authMiddleware, matchesController.deleteMatch);

module.exports = router;