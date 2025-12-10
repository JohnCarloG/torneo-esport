import React from 'react';

function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <h2>Elenco Studenti</h2>
      <table>
        <thead>
          <tr>
            <th>ID Studente</th>
            <th>Nome</th>
            <th>Cognome</th>
            <th>Email</th>
            <th>ID Squadra</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id_studente}>
                <td>{student.id_studente}</td>
                <td>{student.nome}</td>
                <td>{student.cognome}</td>
                <td>{student.email}</td>
                <td>{student.id_squadra}</td>
                <td>
                  <button onClick={() => onEdit(student)} className="edit">Modifica</button>
                  <button onClick={() => onDelete(student.id_studente)} className="delete">Elimina</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">Nessun studente trovato.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;