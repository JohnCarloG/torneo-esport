const Student = require('../models/studentModel');

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.getAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentByCf = async (req, res) => {
  try {
    const student = await Student.findById(req.params.cf);
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Studente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createStudent = async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.update(req.params.cf, req.body);
    if (updatedStudent) {
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Studente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const studentCf = req.params.cf;
    
    const student = await Student.findById(studentCf);
    if (!student) {
      return res.status(404).json({ message: 'Studente non trovato.' });
    }
    const studentId = student.ID; // Assuming student object has an ID field

    // Check if the student is participating in any teams
    const isParticipatingInTeams = await Student.isParticipatingInTeams(studentId);
    if (isParticipatingInTeams) {
      return res.status(400).json({ message: 'Impossibile eliminare lo studente: è iscritto a una o più squadre.' });
    }

    // Check if the student is assigned as a commentator in any match
    const isCommentator = await Student.isCommentatorInMatches(studentId);
    if (isCommentator) {
      return res.status(400).json({ message: 'Impossibile eliminare lo studente: è assegnato come commentatore in una o più partite.' });
    }

    const affectedRows = await Student.remove(studentCf);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Studente eliminato con successo.' });
    } else {
      res.status(404).json({ message: 'Studente non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllStudents,
  getStudentByCf,
  createStudent,
  updateStudent,
  deleteStudent,
};