import React, { useState, useEffect } from 'react';
import { createTeacher, updateTeacher } from '../../services/api';

function TeacherForm({ onSuccess, teacherToEdit, clearEdit }) {
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    password: '', // Password should only be for creation
  });
  const [error, setError] = useState(null);

  const isEditing = !!teacherToEdit;

  useEffect(() => {
    if (isEditing) {
      setFormData({
        nome: teacherToEdit.nome,
        cognome: teacherToEdit.cognome,
        email: teacherToEdit.email,
        password: '', // Don't pre-fill password
      });
    } else {
      setFormData({
        nome: '',
        cognome: '',
        email: '',
        password: '',
      });
    }
  }, [teacherToEdit, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const dataToSend = { ...formData };
    if (isEditing && !dataToSend.password) {
      // If editing and password is not changed, don't send it
      delete dataToSend.password;
    }

    try {
      if (isEditing) {
        await updateTeacher(teacherToEdit.id_docente, dataToSend);
      } else {
        await createTeacher(dataToSend);
      }
      onSuccess();
    } catch (err) {
      setError('Errore durante il salvataggio del docente.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{isEditing ? 'Modifica Docente' : 'Crea Nuovo Docente'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome</label>
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome"
            required
          />
        </div>
        <div className="form-group">
          <label>Cognome</label>
          <input
            type="text"
            name="cognome"
            value={formData.cognome}
            onChange={handleChange}
            placeholder="Cognome"
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={isEditing ? 'Lascia vuoto per non cambiare' : 'Password'}
            required={!isEditing}
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary">{isEditing ? 'Aggiorna' : 'Crea'}</button>
          {isEditing && <button type="button" onClick={clearEdit} className="secondary">Annulla</button>}
        </div>
      </form>
    </div>
  );
}

export default TeacherForm;