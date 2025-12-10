import React from 'react';

function MatchList({ matches, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <h2>Elenco Partite</h2>
      <table>
        <thead>
          <tr>
            <th>ID Partita</th>
            <th>ID Gioco</th>
            <th>Squadra 1</th>
            <th>Squadra 2</th>
            <th>Data e Ora</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {matches.length > 0 ? (
            matches.map((match) => (
              <tr key={match.id_partita}>
                <td>{match.id_partita}</td>
                <td>{match.id_gioco}</td>
                <td>{match.id_squadra1}</td>
                <td>{match.id_squadra2}</td>
                <td>{new Date(match.data_ora).toLocaleString()}</td>
                <td>
                  <button onClick={() => onEdit(match)} className="edit">Modifica</button>
                  <button onClick={() => onDelete(match.id_partita)} className="delete">Elimina</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">Nessuna partita trovata.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MatchList;