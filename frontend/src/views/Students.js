import React, { useState, useEffect } from 'react';
import { getStudents, deleteStudent } from '../services/api';
import StudentList from '../components/students/StudentList';
import StudentForm from '../components/students/StudentForm';
import '../components/forms.css';

function Students() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);
  const [studentToEdit, setStudentToEdit] = useState(null);

  const fetchStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data);
    } catch (err) {
      setError('Impossibile caricare gli studenti.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSuccess = () => {
    fetchStudents();
    setStudentToEdit(null);
  };

  const handleEdit = (student) => {
    setStudentToEdit(student);
  };

  const handleDelete = async (studentId) => {
    if (window.confirm('Sei sicuro di voler eliminare questo studente?')) {
      try {
        await deleteStudent(studentId);
        fetchStudents();
      } catch (err) {
        setError('Errore durante l\'eliminazione dello studente.');
        console.error(err);
      }
    }
  };

  const clearEdit = () => {
    setStudentToEdit(null);
  }

  return (
    <div className="CrudContainer">
      <h1>Gestione Studenti</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <StudentForm 
        onSuccess={handleSuccess}
        studentToEdit={studentToEdit}
        clearEdit={clearEdit}
      />
      <hr />
      <StudentList 
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Students;
