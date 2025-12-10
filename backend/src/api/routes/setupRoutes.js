const express = require('express');
const router = express.Router();
const setupController = require('../controllers/setupController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// Route to create database tables
router.post('/create-tables', authMiddleware, setupController.createTables); // Apply authMiddleware

module.exports = router;
