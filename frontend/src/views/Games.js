import React, { useState, useEffect, useMemo } from 'react';
import { getGames, deleteGame } from '../services/api';
import GameList from '../components/games/GameList';
import GameForm from '../components/games/GameForm';
import '../components/forms.css'; // Import shared component styles

function Games() {
  const [games, setGames] = useState([]);
  const [error, setError] = useState(null);
  const [gameToEdit, setGameToEdit] = useState(null);

  // States for filtering and sorting
  const [filterText, setFilterText] = useState('');
  const [sortKey, setSortKey] = useState('Nome'); // Default sort by Nome
  const [sortDirection, setSortDirection] = useState('asc'); // Default ascending

  const fetchGames = async () => {
    try {
      const response = await getGames();
      setGames(response.data);
    } catch (err) {
      setError('Impossibile caricare i videogiochi.');
      console.error(err);
    }
  };

  // Fetch games when the component mounts
  useEffect(() => {
    fetchGames();
  }, []);

  // Memoized list of filtered and sorted games
  const filteredAndSortedGames = useMemo(() => {
    let currentGames = [...games];

    // 1. Filter
    if (filterText) {
      currentGames = currentGames.filter(game =>
        game.Nome.toLowerCase().includes(filterText.toLowerCase())
      );
    }

    // 2. Sort
    currentGames.sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return currentGames;
  }, [games, filterText, sortKey, sortDirection]);


  const handleSuccess = () => {
    // Refetch all games to ensure the list is up-to-date
    fetchGames();
    // Clear the editing state
    setGameToEdit(null);
  };

  const handleEdit = (game) => {
    setGameToEdit(game);
  };

  const handleDelete = async (gameId) => {
    if (window.confirm('Sei sicuro di voler eliminare questo videogioco?')) {
      try {
        await deleteGame(gameId);
        // Refresh the list after deletion
        fetchGames();
      } catch (err) {
        setError(err.response?.data?.message || 'Errore durante l\'eliminazione del videogioco.');
        console.error(err);
      }
    }
  };

  const clearEdit = () => {
    setGameToEdit(null);
  }

  return (
    <div className="CrudContainer">
      <h1>Gestione Videogiochi</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <GameForm 
        onSuccess={handleSuccess}
        gameToEdit={gameToEdit}
        clearEdit={clearEdit}
      />
      <hr />

      {/* Filter and Sort Controls */}
      <div className="controls-container">
        <input
          type="text"
          placeholder="Filtra per nome..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="filter-input"
        />
        <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} className="sort-select">
          <option value="Nome">Ordina per Nome</option>
          <option value="ID">Ordina per ID</option>
          <option value="NumGiocatoriPerSquadra">Ordina per Giocatori/Squadra</option>
        </select>
        <button onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')} className="sort-direction-btn">
          {sortDirection === 'asc' ? '▲' : '▼'}
        </button>
      </div>

      <GameList 
        games={filteredAndSortedGames} // Pass the filtered and sorted list
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Games;
