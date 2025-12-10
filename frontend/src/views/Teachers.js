import React, { useState, useEffect } from 'react';
import { getTeachers, deleteTeacher } from '../services/api';
import TeacherList from '../components/teachers/TeacherList';
import TeacherForm from '../components/teachers/TeacherForm';
import '../components/forms.css';

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [error, setError] = useState(null);
  const [teacherToEdit, setTeacherToEdit] = useState(null);

  const fetchTeachers = async () => {
    try {
      const response = await getTeachers();
      setTeachers(response.data);
    } catch (err) {
      setError('Impossibile caricare i docenti.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleSuccess = () => {
    fetchTeachers();
    setTeacherToEdit(null);
  };

  const handleEdit = (teacher) => {
    setTeacherToEdit(teacher);
  };

  const handleDelete = async (teacherId) => {
    if (window.confirm('Sei sicuro di voler eliminare questo docente?')) {
      try {
        await deleteTeacher(teacherId);
        fetchTeachers();
      } catch (err) {
        setError('Errore durante l\'eliminazione del docente.');
        console.error(err);
      }
    }
  };

  const clearEdit = () => {
    setTeacherToEdit(null);
  }

  return (
    <div className="CrudContainer">
      <h1>Gestione Docenti</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <TeacherForm 
        onSuccess={handleSuccess}
        teacherToEdit={teacherToEdit}
        clearEdit={clearEdit}
      />
      <hr />
      <TeacherList 
        teachers={teachers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Teachers;
