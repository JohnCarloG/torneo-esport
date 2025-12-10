import React, { useState, useEffect, useMemo } from 'react'; // Import useMemo
import { createMatch, updateMatch, getGames, getTeams, getStudents, getMatches } from '../../services/api';

function MatchForm({ onSuccess, matchToEdit, clearEdit }) {
  const roundOptions = useMemo(() => ['Sedicesimi', 'Ottavi', 'Quarti', 'Semifinale', 'Finale'], []); // Wrap with useMemo
  const [formData, setFormData] = useState({
    id_gioco: '',
    id_squadra1: '',
    id_squadra2: '',
    data_ora: '',
    iddocente: '',
    id_studente_commentatore: '',
    round: '', // New field for round
    id_partita_precedente1: '', // New field for previous match 1
    id_partita_precedente2: '', // New field for previous match 2
    // Add other match fields as needed, e.g., Punti1, Punti2, IDVINCITORE etc.
  });
  const [games, setGames] = useState([]);
  const [teams, setTeams] = useState([]);
  const [students, setStudents] = useState([]);
  const [previousMatches, setPreviousMatches] = useState([]); // State for previous matches
  const [error, setError] = useState(null);

  useEffect(() => {
    if (matchToEdit) {
      setFormData({
        id_gioco: matchToEdit.id_gioco || '',
        id_squadra1: matchToEdit.id_squadra1 || '',
        id_squadra2: matchToEdit.id_squadra2 || '',
        data_ora: matchToEdit.data_ora ? new Date(matchToEdit.data_ora).toISOString().slice(0, 16) : '',
        iddocente: matchToEdit.iddocente || '',
        id_studente_commentatore: matchToEdit.id_studente_commentatore || '',
        round: matchToEdit.round || '', // Initialize round
        id_partita_precedente1: matchToEdit.id_partita_precedente1 || '', // Initialize previous match 1
        id_partita_precedente2: matchToEdit.id_partita_precedente2 || '', // Initialize previous match 2
      });
    } else {
      setFormData({
        id_gioco: '',
        id_squadra1: '',
        id_squadra2: '',
        data_ora: '',
        iddocente: '',
        id_studente_commentatore: '',
        round: '',
        id_partita_precedente1: '',
        id_partita_precedente2: '',
      });
    }
  }, [matchToEdit]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gamesResponse, teamsResponse, studentsResponse] = await Promise.all([
          getGames(),
          getTeams(),
          getStudents(),
        ]);
        setGames(gamesResponse.data);
        setTeams(teamsResponse.data);
        setStudents(studentsResponse.data);
      } catch (err) {
        setError('Impossibile caricare dati per il form.');
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // Effect to fetch previous matches based on selected game and round
  useEffect(() => {
    const fetchPreviousMatches = async () => {
      if (formData.id_gioco && formData.round) {
        const currentRoundIndex = roundOptions.indexOf(formData.round);
        if (currentRoundIndex > 0) { // If it's not the first round
          const previousRound = roundOptions[currentRoundIndex - 1];
          try {
            const matchesResponse = await getMatches(formData.id_gioco, previousRound);
            setPreviousMatches(matchesResponse.data);
          } catch (err) {
            setError('Impossibile caricare le partite precedenti.');
            console.error(err);
          }
        } else {
          setPreviousMatches([]); // No previous matches for the first round
        }
      } else {
        setPreviousMatches([]);
      }
    };
    fetchPreviousMatches();
  }, [formData.id_gioco, formData.round, roundOptions]); // Re-fetch when game or round changes


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic client-side validation for team selection
    if (formData.id_squadra1 && formData.id_squadra2 && formData.id_squadra1 === formData.id_squadra2) {
      setError('Le due squadre devono essere diverse.');
      return;
    }

    try {
      const payload = {
        Data: formData.data_ora.split('T')[0],
        Ora: formData.data_ora.split('T')[1],
        IDDOCENTE: formData.iddocente || null,
        IDSquadra1: formData.id_squadra1,
        IDSquadra2: formData.id_squadra2,
        IDSTUDENTECOMMENTATORE: formData.id_studente_commentatore || null,
        Round: formData.round || null, // Include Round
        IDPARTITAPRECEDENTE1: formData.id_partita_precedente1 || null, // Include Previous Match 1
        IDPARTITAPRECEDENTE2: formData.id_partita_precedente2 || null, // Include Previous Match 2
        // ... include other fields like Punti1, Punti2, IDVINCITORE etc. when they are added to the form
      };

      if (matchToEdit) {
        await updateMatch(matchToEdit.ID, payload); // Assuming matchToEdit.ID is the correct ID field
      } else {
        await createMatch(payload);
      }
      onSuccess(); // Callback to refresh the list
    } catch (err) {
      setError('Errore durante il salvataggio della partita.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{matchToEdit ? 'Modifica Partita' : 'Crea Nuova Partita'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Gioco</label>
          <select name="id_gioco" value={formData.id_gioco} onChange={handleChange} required>
            <option value="">Seleziona un Gioco</option>
            {games.map(game => (
              <option key={game.ID} value={game.ID}>{game.Nome}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Round</label>
          <select name="round" value={formData.round} onChange={handleChange} required>
            <option value="">Seleziona un Round</option>
            {roundOptions.map(round => (
              <option key={round} value={round}>{round}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Squadra 1</label>
          <select name="id_squadra1" value={formData.id_squadra1} onChange={handleChange} required>
            <option value="">Seleziona Squadra 1</option>
            {teams.map(team => (
              <option key={team.ID} value={team.ID}>{team.Nome}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Squadra 2</label>
          <select name="id_squadra2" value={formData.id_squadra2} onChange={handleChange} required>
            <option value="">Seleziona Squadra 2</option>
            {teams.map(team => (
              <option key={team.ID} value={team.ID}>{team.Nome}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Data e Ora</label>
          <input
            type="datetime-local"
            name="data_ora"
            value={formData.data_ora}
            onChange={handleChange}
            required
          />
        </div>

        {/* New field for Student Commentator */}
        <div className="form-group">
          <label>Studente Commentatore (Opzionale)</label>
          <select 
            name="id_studente_commentatore" 
            value={formData.id_studente_commentatore} 
            onChange={handleChange}
          >
            <option value="">Nessun Commentatore</option>
            {students.map(student => (
              <option key={student.ID} value={student.ID}>{student.Nome} {student.Cognome}</option>
            ))}
          </select>
        </div>

        {formData.round && roundOptions.indexOf(formData.round) > 0 && ( // Only show if not the first round
          <>
            <div className="form-group">
              <label>Partita Precedente 1 (Opzionale)</label>
              <select 
                name="id_partita_precedente1" 
                value={formData.id_partita_precedente1} 
                onChange={handleChange}
              >
                <option value="">Nessuna</option>
                {previousMatches.map(match => (
                  <option key={match.ID} value={match.ID}>
                    Match {match.ID}: {match.NomeSquadra1} vs {match.NomeSquadra2} ({match.Round})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Partita Precedente 2 (Opzionale)</label>
              <select 
                name="id_partita_precedente2" 
                value={formData.id_partita_precedente2} 
                onChange={handleChange}
              >
                <option value="">Nessuna</option>
                {previousMatches.map(match => (
                  <option key={match.ID} value={match.ID}>
                    Match {match.ID}: {match.NomeSquadra1} vs {match.NomeSquadra2} ({match.Round})
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary">{matchToEdit ? 'Aggiorna' : 'Crea'}</button>
          {matchToEdit && <button type="button" onClick={clearEdit} className="secondary">Annulla</button>}
        </div>
      </form>
    </div>
  );
}

export default MatchForm;