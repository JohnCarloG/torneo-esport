const Match = require('../models/matchModel');
const Game = require('../models/gameModel'); // Assuming Game model might be needed for bracket info
// const Team = require('../models/teamModel'); // Assuming Team model might be needed

const getBracketByGameId = async (req, res) => {
  try {
    const { game_id } = req.params;

    // Fetch all matches for the given game_id using Match.getAll
    const matches = await Match.getAll(game_id);

    // Organize matches by round
    const bracket = {};
    matches.forEach(match => {
      if (match.Round) {
        if (!bracket[match.Round]) {
          bracket[match.Round] = [];
        }
        bracket[match.Round].push(match);
      }
    });

    if (Object.keys(bracket).length > 0) {
      res.json(bracket);
    } else {
      res.status(404).json({ message: 'Nessun tabellone trovato per questo gioco o le partite non hanno un round assegnato.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBracketByGameId,
};
