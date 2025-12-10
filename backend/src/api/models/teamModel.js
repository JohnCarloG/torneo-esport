const pool = require('../services/db');

const Team = {
  async getAll() {
    const [rows] = await pool.query(`
      SELECT 
        s.ID, 
        s.Nome, 
        s.IDGIOCO, 
        g.Nome as NomeGioco,
        s.IDCAPITANO,
        st.Nome as NomeCapitano,
        st.Cognome as CognomeCapitano
      FROM SQUADRA s
      LEFT JOIN GIOCO g ON s.IDGIOCO = g.ID
      LEFT JOIN STUDENTE st ON s.IDCAPITANO = st.ID
    `);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT 
        s.ID, 
        s.Nome, 
        s.IDGIOCO, 
        g.Nome as NomeGioco,
        s.IDCAPITANO,
        st.Nome as NomeCapitano,
        st.Cognome as CognomeCapitano
      FROM SQUADRA s
      LEFT JOIN GIOCO g ON s.IDGIOCO = g.ID
      LEFT JOIN STUDENTE st ON s.IDCAPITANO = st.ID
      WHERE s.ID = ?
    `, [id]);
    return rows[0];
  },

  async create(teamData) {
    const { Nome, IDGIOCO, IDCAPITANO } = teamData;
    const [result] = await pool.query(
      'INSERT INTO SQUADRA (Nome, IDGIOCO, IDCAPITANO) VALUES (?, ?, ?)',
      [Nome, IDGIOCO, IDCAPITANO]
    );
    return { ID: result.insertId, ...teamData };
  },

  async update(id, teamData) {
    const { Nome, IDGIOCO, IDCAPITANO } = teamData;
    const [result] = await pool.query(
      'UPDATE SQUADRA SET Nome = ?, IDGIOCO = ?, IDCAPITANO = ? WHERE ID = ?',
      [Nome, IDGIOCO, IDCAPITANO, id]
    );
    return result.affectedRows > 0 ? { ID: id, ...teamData } : null;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM SQUADRA WHERE ID = ?', [id]);
    return result.affectedRows;
  },

  async findByNameAndGameId(name, gameId) {
    const [rows] = await pool.query(
      'SELECT ID FROM SQUADRA WHERE Nome = ? AND IDGIOCO = ?',
      [name, gameId]
    );
    return rows[0]; // Returns team if found, otherwise undefined
  },

  async isStudentAlreadyInTeamForGame(studentId, gameId) {
    const [rows] = await pool.query(
      `SELECT ps.ID_SQUADRA
       FROM PARTECIPAZIONE_SQUADRA ps
       JOIN SQUADRA s ON ps.ID_SQUADRA = s.ID
       WHERE ps.ID_STUDENTE = ? AND s.IDGIOCO = ?`,
      [studentId, gameId]
    );
    return rows.length > 0; // True if student is in any team for that game
  },

  async addTeamMembers(teamId, studentIds) {
    if (!studentIds || studentIds.length === 0) return;
    const values = studentIds.map(studentId => `(${teamId}, ${studentId})`).join(',');
    await pool.query(`INSERT INTO PARTECIPAZIONE_SQUADRA (ID_SQUADRA, ID_STUDENTE) VALUES ${values}`);
  },

  async removeTeamMembers(teamId, studentIds) {
    if (!studentIds || studentIds.length === 0) return;
    await pool.query(
      `DELETE FROM PARTECIPAZIONE_SQUADRA WHERE ID_SQUADRA = ? AND ID_STUDENTE IN (?)`,
      [teamId, studentIds]
    );
  },

  async getTeamMembers(teamId) {
    const [rows] = await pool.query(
      `SELECT ID_STUDENTE FROM PARTECIPAZIONE_SQUADRA WHERE ID_SQUADRA = ?`,
      [teamId]
    );
    return rows.map(row => row.ID_STUDENTE);
  },

  async findTeamsByGameId(gameId) {
    const [rows] = await pool.query(
      'SELECT ID FROM SQUADRA WHERE IDGIOCO = ?',
      [gameId]
    );
    return rows; // Returns an array of team IDs
  },
};

module.exports = Team;