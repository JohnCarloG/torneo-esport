const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');
const authMiddleware = require('../middleware/authMiddleware'); // Import authMiddleware

// GET /students - Get all students
router.get('/', authMiddleware, studentsController.getAllStudents);

// POST /students - Create a new student
router.post('/', authMiddleware, studentsController.createStudent);

// GET /students/:cf - Get a single student by CF
router.get('/:cf', authMiddleware, studentsController.getStudentByCf);

// PUT /students/:cf - Update a student by CF
router.put('/:cf', authMiddleware, studentsController.updateStudent);

// DELETE /students/:cf - Delete a student by CF
router.delete('/:cf', authMiddleware, studentsController.deleteStudent);

module.exports = router;