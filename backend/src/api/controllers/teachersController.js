const Teacher = require('../models/teacherModel');
const Match = require('../models/matchModel');

const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.getAll();
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (teacher) {
      res.json(teacher);
    } else {
      res.status(404).json({ message: 'Docente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTeacher = async (req, res) => {
  try {
    const newTeacher = await Teacher.create(req.body);
    res.status(201).json(newTeacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const updatedTeacher = await Teacher.update(req.params.id, req.body);
    if (updatedTeacher) {
      res.json(updatedTeacher);
    } else {
      res.status(404).json({ message: 'Docente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const teacherId = req.params.id;

    // Check if the teacher is assigned to any matches
    const teacherHasMatches = await Match.hasMatchesAsTeacher(teacherId);
    if (teacherHasMatches) {
      return res.status(400).json({ message: 'Impossibile eliminare il docente: è assegnato a una o più partite.' });
    }

    const affectedRows = await Teacher.remove(teacherId);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Docente eliminato con successo.' });
    } else {
      res.status(404).json({ message: 'Docente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};