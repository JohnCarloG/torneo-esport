import React from 'react';

function GameList({ games, onEdit, onDelete }) {
  if (!games || games.length === 0) {
    return <p>Nessun videogioco trovato.</p>;
  }

  return (
    <div>
      <h2>Elenco Videogiochi</h2>
      <ul>
        {games.map((game) => (
          <li key={game.ID}>
            <span>
              <strong>{game.Nome}</strong>: {game.Obiettivo}
            </span>
            <div>
              <button onClick={() => onEdit(game)} style={{ marginRight: '10px' }}>Modifica</button>
              <button onClick={() => onDelete(game.ID)} className="delete-btn">Elimina</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GameList;
