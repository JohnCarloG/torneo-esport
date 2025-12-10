const Game = require('../models/gameModel');
const Team = require('../models/teamModel');

const getAllGames = async (req, res) => {
  try {
    const games = await Game.getAll();
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (game) {
      res.json(game);
    } else {
      res.status(404).json({ message: 'Videogioco non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createGame = async (req, res) => {
  try {
    const newGame = await Game.create(req.body);
    res.status(201).json(newGame);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateGame = async (req, res) => {
  try {
    const updatedGame = await Game.update(req.params.id, req.body);
    res.json(updatedGame);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteGame = async (req, res) => {
  try {
    const gameId = req.params.id;

    // Check if there are any teams connected to this game
    const connectedTeams = await Team.findTeamsByGameId(gameId);
    if (connectedTeams && connectedTeams.length > 0) {
      return res.status(400).json({ message: 'Impossibile eliminare il videogioco: ci sono squadre ad esso collegate.' });
    }

    const affectedRows = await Game.remove(gameId);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Videogioco eliminato con successo.' });
    } else {
      res.status(404).json({ message: 'Videogioco non trovato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllGames,
  getGameById,
  createGame,
  updateGame,
  deleteGame,
};
