const pool = require('../services/db');

const getAll = async () => {
  const [rows] = await pool.query('SELECT ID, Nome, Obiettivo, NumGiocatoriPerSquadra FROM GIOCO');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT ID, Nome, Obiettivo, NumGiocatoriPerSquadra FROM GIOCO WHERE ID = ?', [id]);
  return rows[0];
};

const create = async ({ Nome, Obiettivo, NumGiocatoriPerSquadra }) => {
  const [result] = await pool.query('INSERT INTO GIOCO (Nome, Obiettivo, NumGiocatoriPerSquadra) VALUES (?, ?, ?)', [Nome, Obiettivo, NumGiocatoriPerSquadra]);
  return { id: result.insertId, Nome, Obiettivo, NumGiocatoriPerSquadra };
};

const update = async (id, { Nome, Obiettivo, NumGiocatoriPerSquadra }) => {
  await pool.query('UPDATE GIOCO SET Nome = ?, Obiettivo = ?, NumGiocatoriPerSquadra = ? WHERE ID = ?', [Nome, Obiettivo, NumGiocatoriPerSquadra, id]);
  return { id, Nome, Obiettivo, NumGiocatoriPerSquadra };
};

const remove = async (id) => {
  const [result] = await pool.query('DELETE FROM GIOCO WHERE ID = ?', [id]);
  return result.affectedRows;
};

module.exports = {
  getAll,
  findById,
  create,
  update,
  remove,
};
