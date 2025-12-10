const pool = require('../services/db');

const Match = {
  async getAll(gameId = null, round = null) {
    let query = `
      SELECT
        p.ID,
        p.Data,
        p.Ora,
        p.IDDOCENTE,
        d.Nome AS NomeDocente,
        d.Cognome AS CognomeDocente,
        s1.IDSQUADRA AS IDSquadra1,
        sq1.Nome AS NomeSquadra1,
        s1.Punti1,
        s2.IDSQUADRA AS IDSquadra2,
        sq2.Nome AS NomeSquadra2,
        s2.Punti2,
        p.IDVINCITORE,
        p.Round,
        p.IDPARTITAPRECEDENTE1,
        p.IDPARTITAPRECEDENTE2,
        p.IDSTUDENTECOMMENTATORE,
        v_sq.Nome AS NomeVincitore,
        st_com.Nome AS NomeCommentatore,
        st_com.Cognome AS CognomeCommentatore
      FROM PARTITA p
      LEFT JOIN DOCENTE d ON p.IDDOCENTE = d.ID
      LEFT JOIN SQUADRA1 s1 ON p.ID = s1.IDPARTITA
      LEFT JOIN SQUADRA sq1 ON s1.IDSQUADRA = sq1.ID
      LEFT JOIN SQUADRA2 s2 ON p.ID = s2.IDPARTITA
      LEFT JOIN SQUADRA sq2 ON s2.IDSQUADRA = sq2.ID
      LEFT JOIN SQUADRA v_sq ON p.IDVINCITORE = v_sq.ID
      LEFT JOIN STUDENTE st_com ON p.IDSTUDENTECOMMENTATORE = st_com.ID
    `;
    const params = [];
    const whereClauses = [];

    if (gameId) {
      // Need to join with SQUADRA to filter by gameId
      query += `
        LEFT JOIN SQUADRA sq_filter1 ON s1.IDSQUADRA = sq_filter1.ID
        LEFT JOIN SQUADRA sq_filter2 ON s2.IDSQUADRA = sq_filter2.ID
      `;
      whereClauses.push(`(sq_filter1.IDGIOCO = ? OR sq_filter2.IDGIOCO = ?)`);
      params.push(gameId, gameId);
    }

    if (round) {
      whereClauses.push(`p.Round = ?`);
      params.push(round);
    }

    if (whereClauses.length > 0) {
      query += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    query += ` ORDER BY p.Data DESC, p.Ora DESC`;

    const [rows] = await pool.query(query, params);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT 
        p.ID, 
        p.Data, 
        p.Ora, 
        p.IDDOCENTE,
        d.Nome AS NomeDocente,
        d.Cognome AS CognomeDocente,
        s1.IDSQUADRA AS IDSquadra1,
        sq1.Nome AS NomeSquadra1,
        s1.Punti1,
        s2.IDSQUADRA AS IDSquadra2,
        sq2.Nome AS NomeSquadra2,
        s2.Punti2,
        p.IDVINCITORE,
        p.Round,
        p.IDPARTITAPRECEDENTE1,
        p.IDPARTITAPRECEDENTE2,
        p.IDSTUDENTECOMMENTATORE,
        v_sq.Nome AS NomeVincitore,
        st_com.Nome AS NomeCommentatore,
        st_com.Cognome AS CognomeCommentatore
      FROM PARTITA p
      LEFT JOIN DOCENTE d ON p.IDDOCENTE = d.ID
      LEFT JOIN SQUADRA1 s1 ON p.ID = s1.IDPARTITA
      LEFT JOIN SQUADRA sq1 ON s1.IDSQUADRA = sq1.ID
      LEFT JOIN SQUADRA2 s2 ON p.ID = s2.IDPARTITA
      LEFT JOIN SQUADRA sq2 ON s2.IDSQUADRA = sq2.ID
      LEFT JOIN SQUADRA v_sq ON p.IDVINCITORE = v_sq.ID
      LEFT JOIN STUDENTE st_com ON p.IDSTUDENTECOMMENTATORE = st_com.ID
      WHERE p.ID = ?
    `, [id]);
    return rows[0];
  },

  async create(matchData) {
    const { Data, Ora, IDDOCENTE, IDSquadra1, IDSquadra2, Punti1 = null, Punti2 = null, IDVINCITORE = null, Round = null, IDPARTITAPRECEDENTE1 = null, IDPARTITAPRECEDENTE2 = null, IDSTUDENTECOMMENTATORE = null } = matchData;
    let connection;
    try {
      connection = await pool.getConnection();
      await connection.beginTransaction();

      const [result] = await connection.query(
        'INSERT INTO PARTITA (Data, Ora, IDDOCENTE, IDVINCITORE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2, IDSTUDENTECOMMENTATORE) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [Data, Ora, IDDOCENTE, IDVINCITORE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2, IDSTUDENTECOMMENTATORE]
      );
      const matchId = result.insertId;

      await connection.query(
        'INSERT INTO SQUADRA1 (IDPARTITA, IDSquadra, Punti1) VALUES (?, ?, ?)',
        [matchId, IDSquadra1, Punti1]
      );
      await connection.query(
        'INSERT INTO SQUADRA2 (IDPARTITA, IDSquadra, Punti2) VALUES (?, ?, ?)',
        [matchId, IDSquadra2, Punti2]
      );

      await connection.commit();
      return { ID: matchId, ...matchData };
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  },

  async update(id, matchData) {
    const { Data, Ora, IDDOCENTE, IDSquadra1, IDSquadra2, Punti1 = null, Punti2 = null, IDVINCITORE = null, Round = null, IDPARTITAPRECEDENTE1 = null, IDPARTITAPRECEDENTE2 = null, IDSTUDENTECOMMENTATORE = null } = matchData;
    let connection;
    try {
      connection = await pool.getConnection();
      await connection.beginTransaction();

      const [resultPartita] = await connection.query(
        'UPDATE PARTITA SET Data = ?, Ora = ?, IDDOCENTE = ?, IDVINCITORE = ?, Round = ?, IDPARTITAPRECEDENTE1 = ?, IDPARTITAPRECEDENTE2 = ?, IDSTUDENTECOMMENTATORE = ? WHERE ID = ?',
        [Data, Ora, IDDOCENTE, IDVINCITORE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2, IDSTUDENTECOMMENTATORE, id]
      );

      const [resultSquadra1] = await connection.query(
        'UPDATE SQUADRA1 SET IDSquadra = ?, Punti1 = ? WHERE IDPARTITA = ?',
        [IDSquadra1, Punti1, id]
      );
      const [resultSquadra2] = await connection.query(
        'UPDATE SQUADRA2 SET IDSquadra = ?, Punti2 = ? WHERE IDPARTITA = ?',
        [IDSquadra2, Punti2, id]
      );
      
      await connection.commit();
      return resultPartita.affectedRows > 0 || resultSquadra1.affectedRows > 0 || resultSquadra2.affectedRows > 0
        ? { ID: id, ...matchData } : null;
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM PARTITA WHERE ID = ?', [id]);
    // CASCADE DELETE should handle SQUADRA1 and SQUADRA2 rows
    return result.affectedRows;
  },

  async hasMatches(teamId) {
    const [rows] = await pool.query(
      `SELECT
         (SELECT COUNT(*) FROM SQUADRA1 WHERE IDSquadra = ?) +
         (SELECT COUNT(*) FROM SQUADRA2 WHERE IDSquadra = ?) AS totalMatches`,
      [teamId, teamId]
    );
    return rows[0].totalMatches > 0;
  },

  async hasMatchesAsTeacher(teacherId) {
    const [rows] = await pool.query(
      `SELECT COUNT(*) AS totalMatches FROM PARTITA WHERE IDDOCENTE = ?`,
      [teacherId]
    );
    return rows[0].totalMatches > 0;
  },

  async findSuccessorMatch(matchId) {
    const [rows] = await pool.query(
      `SELECT
         p.ID AS successorMatchId,
         p.IDPARTITAPRECEDENTE1,
         p.IDPARTITAPRECEDENTE2
       FROM PARTITA p
       WHERE p.IDPARTITAPRECEDENTE1 = ? OR p.IDPARTITAPRECEDENTE2 = ?`,
      [matchId, matchId]
    );

    if (rows.length > 0) {
      const successor = rows[0];
      let slotToUpdate = null;
      if (successor.IDPARTITAPRECEDENTE1 === matchId) {
        slotToUpdate = 'IDSquadra1';
      } else if (successor.IDPARTITAPRECEDENTE2 === matchId) {
        slotToUpdate = 'IDSquadra2';
      }
      return { ...successor, slotToUpdate };
    }
    return null;
  },

  async updateSuccessorMatchParticipant(successorMatchId, teamId, slotToUpdate) {
    let connection;
    try {
      connection = await pool.getConnection();
      await connection.beginTransaction();

      if (slotToUpdate === 'IDSquadra1') {
        await connection.query(
          'UPDATE SQUADRA1 SET IDSquadra = ? WHERE IDPARTITA = ?',
          [teamId, successorMatchId]
        );
      } else if (slotToUpdate === 'IDSquadra2') {
        await connection.query(
          'UPDATE SQUADRA2 SET IDSquadra = ? WHERE IDPARTITA = ?',
          [teamId, successorMatchId]
        );
      }
      await connection.commit();
      return true;
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  },
};

module.exports = Match;