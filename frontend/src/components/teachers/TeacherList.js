import React from 'react';

function TeacherList({ teachers, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <h2>Elenco Docenti</h2>
      <table>
        <thead>
          <tr>
            <th>ID Docente</th>
            <th>Nome</th>
            <th>Cognome</th>
            <th>Email</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((teacher) => (
              <tr key={teacher.id_docente}>
                <td>{teacher.id_docente}</td>
                <td>{teacher.nome}</td>
                <td>{teacher.cognome}</td>
                <td>{teacher.email}</td>
                <td>
                  <button onClick={() => onEdit(teacher)} className="edit">Modifica</button>
                  <button onClick={() => onDelete(teacher.id_docente)} className="delete">Elimina</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">Nessun docente trovato.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherList;