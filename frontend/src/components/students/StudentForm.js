import React, { useState, useEffect } from 'react';
import { createStudent, updateStudent, getTeams } from '../../services/api';

function StudentForm({ onSuccess, studentToEdit, clearEdit }) {
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    id_squadra: '',
  });
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (studentToEdit) {
      setFormData({
        nome: studentToEdit.nome,
        cognome: studentToEdit.cognome,
        email: studentToEdit.email,
        id_squadra: studentToEdit.id_squadra,
      });
    } else {
      setFormData({
        nome: '',
        cognome: '',
        email: '',
        id_squadra: '',
      });
    }
  }, [studentToEdit]);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const teamsResponse = await getTeams();
        setTeams(teamsResponse.data);
      } catch (err) {
        setError('Impossibile caricare le squadre per il form.');
        console.error(err);
      }
    };
    fetchTeams();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      if (studentToEdit) {
        await updateStudent(studentToEdit.id_studente, formData);
      } else {
        await createStudent(formData);
      }
      onSuccess();
    } catch (err) {
      setError('Errore durante il salvataggio dello studente.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{studentToEdit ? 'Modifica Studente' : 'Crea Nuovo Studente'}</h2>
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
          <label>Squadra</label>
          <select name="id_squadra" value={formData.id_squadra} onChange={handleChange}>
            <option value="">Nessuna squadra</option>
            {teams.map(team => (
              <option key={team.id_squadra} value={team.id_squadra}>{team.nome_squadra}</option>
            ))}
          </select>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary">{studentToEdit ? 'Aggiorna' : 'Crea'}</button>
          {studentToEdit && <button type="button" onClick={clearEdit} className="secondary">Annulla</button>}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;