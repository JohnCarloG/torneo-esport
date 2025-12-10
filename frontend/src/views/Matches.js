import React, { useState, useEffect } from 'react';
import { getMatches, deleteMatch } from '../services/api';
import MatchList from '../components/matches/MatchList';
import MatchForm from '../components/matches/MatchForm';
import '../components/forms.css';

function Matches() {
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState(null);
  const [matchToEdit, setMatchToEdit] = useState(null);

  const fetchMatches = async () => {
    try {
      const response = await getMatches();
      setMatches(response.data);
    } catch (err) {
      setError('Impossibile caricare le partite.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleSuccess = () => {
    fetchMatches();
    setMatchToEdit(null);
  };

  const handleEdit = (match) => {
    setMatchToEdit(match);
  };

  const handleDelete = async (matchId) => {
    if (window.confirm('Sei sicuro di voler eliminare questa partita?')) {
      try {
        await deleteMatch(matchId);
        fetchMatches();
      } catch (err) {
        setError('Errore durante l\'eliminazione della partita.');
        console.error(err);
      }
    }
  };

  const clearEdit = () => {
    setMatchToEdit(null);
  }

  return (
    <div className="CrudContainer">
      <h1>Gestione Partite</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <MatchForm 
        onSuccess={handleSuccess}
        matchToEdit={matchToEdit}
        clearEdit={clearEdit}
      />
      <hr />
      <MatchList 
        matches={matches}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Matches;
