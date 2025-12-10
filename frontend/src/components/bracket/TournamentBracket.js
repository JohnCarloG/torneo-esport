import React, { useState, useEffect } from 'react';
import { getGames, getBracketByGameId } from '../../services/api';
import './TournamentBracket.css'; // Assuming you'll create a CSS file for styling

function TournamentBracket() {
  const [games, setGames] = useState([]);
  const [selectedGameId, setSelectedGameId] = useState('');
  const [bracketData, setBracketData] = useState({}); // Stores matches organized by round
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await getGames();
        setGames(response.data);
        if (response.data.length > 0) {
          setSelectedGameId(response.data[0].ID); // Select first game by default
        }
      } catch (err) {
        setError('Impossibile caricare i giochi.');
        console.error(err);
      }
    };
    fetchGames();
  }, []);

  useEffect(() => {
    const fetchBracketData = async () => {
      if (selectedGameId) {
        try {
          const response = await getBracketByGameId(selectedGameId);
          setBracketData(response.data);
        } catch (err) {
          setError('Impossibile caricare il tabellone per il gioco selezionato.');
          console.error(err);
          setBracketData({});
        }
      } else {
        setBracketData({});
      }
    };
    fetchBracketData();
  }, [selectedGameId]);

  const handleGameChange = (e) => {
    setSelectedGameId(e.target.value);
    setError(null);
  };

  const renderMatch = (match) => (
    <div key={match.ID} className="match-card">
      <div className="match-teams">
        <span className={match.IDVINCITORE === match.IDSquadra1 ? 'winner' : ''}>
          {match.NomeSquadra1} {match.Punti1 !== null ? `(${match.Punti1})` : ''}
        </span>
        <span> vs </span>
        <span className={match.IDVINCITORE === match.IDSquadra2 ? 'winner' : ''}>
          {match.NomeSquadra2} {match.Punti2 !== null ? `(${match.Punti2})` : ''}
        </span>
      </div>
      {match.IDVINCITORE && <div className="match-winner">Winner: {match.NomeVincitore}</div>}
      <div className="match-info">
        <span>{new Date(match.Data).toLocaleDateString()} {match.Ora}</span>
        {match.NomeDocente && <span> | Supervisor: {match.NomeDocente} {match.CognomeDocente}</span>}
        {match.NomeCommentatore && <span> | Commentator: {match.NomeCommentatore} {match.CognomeCommentatore}</span>}
      </div>
      {/* You can add links to match details here */}
    </div>
  );

  return (
    <div className="tournament-bracket-container">
      <h2>Tabellone Torneo</h2>

      <div className="game-selector">
        <label htmlFor="game-select">Seleziona Gioco:</label>
        <select id="game-select" value={selectedGameId} onChange={handleGameChange}>
          <option value="">-- Seleziona un Gioco --</option>
          {games.map((game) => (
            <option key={game.ID} value={game.ID}>{game.Nome}</option>
          ))}
        </select>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="bracket-display">
        {Object.keys(bracketData).length > 0 ? (
          Object.keys(bracketData).map(roundName => (
            <div key={roundName} className="round-column">
              <h3>{roundName}</h3>
              <div className="matches-list">
                {bracketData[roundName].map(match => renderMatch(match))}
              </div>
            </div>
          ))
        ) : (
          selectedGameId ? <p>Nessuna partita trovata per questo gioco o round.</p> : <p>Seleziona un gioco per visualizzare il tabellone.</p>
        )}
      </div>
    </div>
  );
}

export default TournamentBracket;