const pool = require('../services/db');

const Student = {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM STUDENTE');
    return rows;
  },

  async findById(cf) {
    const [rows] = await pool.query('SELECT * FROM STUDENTE WHERE CF = ?', [cf]);
    return rows[0];
  },

  async create(studentData) {
    const { Nome, Cognome, CF, Classe } = studentData;
    const [result] = await pool.query(
      'INSERT INTO STUDENTE (Nome, Cognome, CF, Classe) VALUES (?, ?, ?, ?)',
      [Nome, Cognome, CF, Classe]
    );
    return { ID: result.insertId, ...studentData };
  },

  async update(cf, studentData) {
    const { Nome, Cognome, Classe } = studentData; // CF should not be updated
    const [result] = await pool.query(
      'UPDATE STUDENTE SET Nome = ?, Cognome = ?, Classe = ? WHERE CF = ?',
      [Nome, Cognome, Classe, cf]
    );
    return result.affectedRows > 0 ? { CF: cf, ...studentData } : null;
  },

  async remove(cf) {
    const [result] = await pool.query('DELETE FROM STUDENTE WHERE CF = ?', [cf]);
    return result.affectedRows;
  },

  async isParticipatingInTeams(studentId) {
    const [rows] = await pool.query(
      `SELECT ID_SQUADRA FROM PARTECIPAZIONE_SQUADRA WHERE ID_STUDENTE = ?`,
      [studentId]
    );
    return rows.length > 0;
  },

  async isCommentatorInMatches(studentId) {
    const [rows] = await pool.query(
      `SELECT ID FROM PARTITA WHERE IDSTUDENTECOMMENTATORE = ?`,
      [studentId]
    );
    return rows.length > 0;
  },
};

module.exports = Student;