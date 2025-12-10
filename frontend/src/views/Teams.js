import React, { useState, useEffect } from 'react';
import { getTeams, deleteTeam } from '../services/api';
import TeamList from '../components/teams/TeamList';
import TeamForm from '../components/teams/TeamForm';
import '../components/forms.css';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState(null);
  const [teamToEdit, setTeamToEdit] = useState(null);

  const fetchTeams = async () => {
    try {
      const response = await getTeams();
      setTeams(response.data);
    } catch (err) {
      setError('Impossibile caricare le squadre.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleSuccess = () => {
    fetchTeams();
    setTeamToEdit(null);
  };

  const handleEdit = (team) => {
    setTeamToEdit(team);
  };

  const handleDelete = async (teamId) => {
    if (window.confirm('Sei sicuro di voler eliminare questa squadra?')) {
      try {
        await deleteTeam(teamId);
        fetchTeams();
      } catch (err) {
        setError('Errore durante l\'eliminazione della squadra.');
        console.error(err);
      }
    }
  };

  const clearEdit = () => {
    setTeamToEdit(null);
  }

  return (
    <div className="CrudContainer">
      <h1>Gestione Squadre</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <TeamForm 
        onSuccess={handleSuccess}
        teamToEdit={teamToEdit}
        clearEdit={clearEdit}
      />
      <hr />
      <TeamList 
        teams={teams}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Teams;
