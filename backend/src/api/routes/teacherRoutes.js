const express = require('express');
const router = express.Router();
const teachersController = require('../controllers/teachersController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /teachers - Get all teachers
router.get('/', authMiddleware, teachersController.getAllTeachers);

// POST /teachers - Create a new teacher
router.post('/', authMiddleware, teachersController.createTeacher);

// GET /teachers/:id - Get a single teacher by ID
router.get('/:id', authMiddleware, teachersController.getTeacherById);

// PUT /teachers/:id - Update a teacher by ID
router.put('/:id', authMiddleware, teachersController.updateTeacher);

// DELETE /teachers/:id - Delete a teacher by ID
router.delete('/:id', authMiddleware, teachersController.deleteTeacher);

module.exports = router;