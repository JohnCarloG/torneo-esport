const Match = require('../models/matchModel');

const getAllMatches = async (req, res) => {
  try {
    const { gameId, round } = req.query; // Extract query parameters
    const matches = await Match.getAll(gameId, round); // Pass them to the model
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMatchById = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (match) {
      res.json(match);
    } else {
      res.status(404).json({ message: 'Partita non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMatch = async (req, res) => {
  try {
    const newMatch = await Match.create(req.body);
    res.status(201).json(newMatch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      Data, Ora, IDDOCENTE, 
      IDSquadra1, IDSquadra2, 
      Punti1, Punti2, 
      IDVINCITORE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2
    } = req.body;

    const currentMatch = await Match.findById(id);
    if (!currentMatch) {
      return res.status(404).json({ message: 'Partita non trovata.' });
    }

    let winnerIdToUse = IDVINCITORE;

    // Validate scores and determine winner if scores are provided
    if (Punti1 !== undefined && Punti2 !== undefined) {
      const score1 = parseInt(Punti1);
      const score2 = parseInt(Punti2);

      if (isNaN(score1) || isNaN(score2) || score1 < 0 || score2 < 0) {
        return res.status(400).json({ message: 'I punteggi devono essere numeri non negativi.' });
      }

      let calculatedWinner = null;
      if (score1 > score2) {
        calculatedWinner = currentMatch.IDSquadra1; // Use currentMatch's team IDs
      } else if (score2 > score1) {
        calculatedWinner = currentMatch.IDSquadra2; // Use currentMatch's team IDs
      }

      // Prevent incoherent winners
      if (calculatedWinner && winnerIdToUse && calculatedWinner !== winnerIdToUse) {
        return res.status(400).json({ message: 'Il vincitore fornito non corrisponde al risultato calcolato.' });
      }
      if (calculatedWinner) {
        winnerIdToUse = calculatedWinner;
      } else if (score1 === score2) {
        winnerIdToUse = null; // No winner if scores are tied
      }
    } else if (IDVINCITORE) { // If only IDVINCITORE is provided, ensure it's one of the teams
      if (IDVINCITORE !== currentMatch.IDSquadra1 && IDVINCITORE !== currentMatch.IDSquadra2) {
        return res.status(400).json({ message: 'L\'ID del vincitore deve essere una delle squadre partecipanti alla partita.' });
      }
    }


    const updatedMatch = await Match.update(id, { 
      Data, Ora, IDDOCENTE, 
      IDSquadra1: currentMatch.IDSquadra1, // Keep original team IDs unless explicitly changed
      IDSquadra2: currentMatch.IDSquadra2, // Keep original team IDs unless explicitly changed
      Punti1, Punti2, 
      IDVINCITORE: winnerIdToUse, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2
    });

    if (updatedMatch) {
      console.log(`Match ${id} updated. Winner: ${winnerIdToUse}.`);

      // Bracket consistency update logic: propagate winner to next round
      if (winnerIdToUse) { // Only propagate if a winner was determined
        const successorMatchInfo = await Match.findSuccessorMatch(parseInt(id)); // id is string from req.params
        if (successorMatchInfo) {
          const { successorMatchId, slotToUpdate } = successorMatchInfo;
          await Match.updateSuccessorMatchParticipant(successorMatchId, winnerIdToUse, slotToUpdate);
          console.log(`Winner ${winnerIdToUse} propagated to successor match ${successorMatchId} into slot ${slotToUpdate}.`);
        }
      }

      res.json(updatedMatch);
    } else {
      res.status(404).json({ message: 'Partita non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMatch = async (req, res) => {
  try {
    const affectedRows = await Match.remove(req.params.id);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Partita eliminata con successo.' });
    } else {
      res.status(404).json({ message: 'Partita non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllMatches,
  getMatchById,
  createMatch,
  updateMatch,
  deleteMatch,
};