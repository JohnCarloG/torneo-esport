const pool = require('../services/db');

const Teacher = {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM DOCENTE');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM DOCENTE WHERE ID = ?', [id]);
    return rows[0];
  },

  async create(teacherData) {
    const { Nome, Cognome } = teacherData;
    const [result] = await pool.query(
      'INSERT INTO DOCENTE (Nome, Cognome) VALUES (?, ?)',
      [Nome, Cognome]
    );
    return { ID: result.insertId, ...teacherData };
  },

  async update(id, teacherData) {
    const { Nome, Cognome } = teacherData;
    const [result] = await pool.query(
      'UPDATE DOCENTE SET Nome = ?, Cognome = ? WHERE ID = ?',
      [Nome, Cognome, id]
    );
    return result.affectedRows > 0 ? { ID: id, ...teacherData } : null;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM DOCENTE WHERE ID = ?', [id]);
    return result.affectedRows;
  },
};

module.exports = Teacher;