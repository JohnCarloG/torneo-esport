import React from 'react';

function TeamList({ teams, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <h2>Elenco Squadre</h2>
      <table>
        <thead>
          <tr>
            <th>ID Squadra</th>
            <th>Nome Squadra</th>
            <th>ID Docente</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {teams.length > 0 ? (
            teams.map((team) => (
              <tr key={team.id_squadra}>
                <td>{team.id_squadra}</td>
                <td>{team.nome_squadra}</td>
                <td>{team.id_docente}</td>
                <td>
                  <button onClick={() => onEdit(team)} className="edit">Modifica</button>
                  <button onClick={() => onDelete(team.id_squadra)} className="delete">Elimina</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">Nessuna squadra trovata.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TeamList;