import React, { useState, useEffect } from 'react';
import { createTeam, updateTeam, getGames, getStudents } from '../../services/api'; // Removed getTeachers
import '../forms.css'; // Assuming this CSS handles general form styling

function TeamForm({ onSuccess, teamToEdit, clearEdit }) {
  const [formData, setFormData] = useState({
    nome: '', // Changed from nome_squadra to nome to match backend
    id_gioco: '', // New field
    id_capitano: '', // New field
    studentIds: [], // New field for team members
  });
  // Removed const [teachers, setTeachers] = useState([]);
  const [games, setGames] = useState([]); // State for games
  const [allStudents, setAllStudents] = useState([]); // State for all students
  const [selectedGamePlayerCount, setSelectedGamePlayerCount] = useState(0); // Player count for selected game
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({}); // For specific field validation messages

  useEffect(() => {
    if (teamToEdit) {
      setFormData({
        nome: teamToEdit.Nome || '',
        id_gioco: teamToEdit.IDGIOCO || '',
        id_capitano: teamToEdit.IDCAPITANO || '',
        studentIds: teamToEdit.members ? teamToEdit.members.map(String) : [], // Assuming members are IDs and might come as numbers
      });
    } else {
      setFormData({
        nome: '',
        id_gioco: '',
        id_capitano: '',
        studentIds: [],
      });
    }
  }, [teamToEdit]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gamesResponse, studentsResponse] = await Promise.all([ // Removed teachersResponse
          getGames(),
          getStudents(),
        ]);
        // Removed setTeachers(teachersResponse.data);
        setGames(gamesResponse.data);
        setAllStudents(studentsResponse.data);
      } catch (err) {
        setError('Impossibile caricare i dati per il form (giochi, studenti).'); // Updated error message
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // Effect to update selectedGamePlayerCount when id_gioco changes
  useEffect(() => {
    const game = games.find(g => g.ID === parseInt(formData.id_gioco));
    if (game && game.NumGiocatoriPerSquadra) {
      setSelectedGamePlayerCount(game.NumGiocatoriPerSquadra);
    } else {
      setSelectedGamePlayerCount(0);
    }
  }, [formData.id_gioco, games]);

  const handleChange = (e) => {
    const { name, value, options } = e.target;
    if (name === 'studentIds') {
      const selectedStudents = Array.from(options)
        .filter(option => option.selected)
        .map(option => option.value);
      setFormData((prev) => ({ ...prev, [name]: selectedStudents }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    // Clear validation error for the field being changed
    setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.nome) errors.nome = 'Il nome della squadra è obbligatorio.';
    if (!formData.id_gioco) errors.id_gioco = 'Il gioco è obbligatorio.';
    if (!formData.id_capitano) errors.id_capitano = 'Il capitano è obbligatorio.';
    if (formData.studentIds.length === 0) errors.studentIds = 'Devi selezionare almeno uno studente.';

    // Client-side validation: Number of players matching game requirement
    if (selectedGamePlayerCount > 0 && formData.studentIds.length !== selectedGamePlayerCount) {
      errors.studentIds = `Il gioco richiede esattamente ${selectedGamePlayerCount} giocatori per squadra. Selezionati: ${formData.studentIds.length}.`;
    }

    // Client-side validation: Captain must be one of the selected members
    if (formData.id_capitano && !formData.studentIds.includes(formData.id_capitano)) {
      errors.id_capitano = 'Il capitano deve essere uno dei membri della squadra selezionati.';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) {
      return;
    }

    try {
      const payload = {
        Nome: formData.nome,
        IDGIOCO: parseInt(formData.id_gioco),
        IDCAPITANO: parseInt(formData.id_capitano),
        studentIds: formData.studentIds.map(Number), // Ensure student IDs are numbers
      };

      if (teamToEdit) {
        await updateTeam(teamToEdit.ID, payload); // Assuming teamToEdit.ID is the correct ID field
      } else {
        await createTeam(payload);
      }
      onSuccess(); // Callback to refresh the list
    } catch (err) {
      setError(err.response?.data?.message || 'Errore durante il salvataggio della squadra.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{teamToEdit ? 'Modifica Squadra' : 'Crea Nuova Squadra'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome Squadra</label>
          <input
            type="text"
            name="nome" // Changed from nome_squadra
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome della squadra"
            required
          />
          {validationErrors.nome && <span className="error-message">{validationErrors.nome}</span>}
        </div>

        <div className="form-group">
          <label>Gioco</label>
          <select name="id_gioco" value={formData.id_gioco} onChange={handleChange} required>
            <option value="">Seleziona un Gioco</option>
            {games.map(game => (
              <option key={game.ID} value={game.ID}>{game.Nome}</option>
            ))}
          </select>
          {validationErrors.id_gioco && <span className="error-message">{validationErrors.id_gioco}</span>}
        </div>

        <div className="form-group">
          <label>Capitano</label>
          <select name="id_capitano" value={formData.id_capitano} onChange={handleChange} required>
            <option value="">Seleziona un Capitano</option>
            {allStudents.filter(student => formData.studentIds.includes(String(student.ID))).map(student => ( // Only show selected students
              <option key={student.ID} value={student.ID}>{student.Nome} {student.Cognome}</option>
            ))}
          </select>
          {validationErrors.id_capitano && <span className="error-message">{validationErrors.id_capitano}</span>}
        </div>

        <div className="form-group">
          <label>Membri della Squadra (max {selectedGamePlayerCount})</label>
          <select
            name="studentIds"
            multiple
            size="5" // Show more options at once
            value={formData.studentIds}
            onChange={handleChange}
            required
          >
            {allStudents.map(student => (
              <option key={student.ID} value={student.ID}>
                {student.Nome} {student.Cognome}
              </option>
            ))}
          </select>
          {validationErrors.studentIds && <span className="error-message">{validationErrors.studentIds}</span>}
          {selectedGamePlayerCount > 0 && (
            <p className="form-info">Selezionati {formData.studentIds.length} di {selectedGamePlayerCount} giocatori richiesti.</p>
          )}
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary">{teamToEdit ? 'Aggiorna' : 'Crea'}</button>
          {teamToEdit && <button type="button" onClick={clearEdit} className="secondary">Annulla</button>}
        </div>
      </form>
    </div>
  );
}

export default TeamForm;