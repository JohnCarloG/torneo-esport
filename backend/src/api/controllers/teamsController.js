const Team = require('../models/teamModel');
const Game = require('../models/gameModel');
const Match = require('../models/matchModel');

const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.getAll();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (team) {
      res.json(team);
    } else {
      res.status(404).json({ message: 'Squadra non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTeam = async (req, res) => {
  try {
    const { Nome, IDGIOCO, IDCAPITANO, studentIds } = req.body; // Assuming studentIds array is sent in req.body

    // 1. Validate Game and get NumGiocatoriPerSquadra
    const game = await Game.findById(IDGIOCO);
    if (!game) {
      return res.status(404).json({ message: 'Gioco non trovato.' });
    }
    const requiredPlayers = game.NumGiocatoriPerSquadra;

    // 2. Validate Unique Team Name per Game
    const existingTeam = await Team.findByNameAndGameId(Nome, IDGIOCO);
    if (existingTeam) {
      return res.status(400).json({ message: 'Esiste già una squadra con questo nome per il gioco selezionato.' });
    }

    // Ensure studentIds is an array and includes the captain
    let allStudentIds = new Set(studentIds || []);
    if (IDCAPITANO) {
      allStudentIds.add(IDCAPITANO);
    }
    allStudentIds = Array.from(allStudentIds);

    // 3. Validate Student Participation (one student per team per game)
    for (const studentId of allStudentIds) {
      const isAlreadyInTeam = await Team.isStudentAlreadyInTeamForGame(studentId, IDGIOCO);
      if (isAlreadyInTeam) {
        return res.status(400).json({ message: `Studente con ID ${studentId} è già in una squadra per questo gioco.` });
      }
    }

    // 4. Validate Number of Players
    if (allStudentIds.length !== requiredPlayers) {
      return res.status(400).json({ message: `Il gioco richiede esattamente ${requiredPlayers} giocatori per squadra. Sono stati forniti ${allStudentIds.length} studenti.` });
    }
    
    // 5. Create the team
    const newTeam = await Team.create({ Nome, IDGIOCO, IDCAPITANO });
    
    // 6. Add team members to the participation table
    if (newTeam && allStudentIds.length > 0) {
      await Team.addTeamMembers(newTeam.ID, allStudentIds);
    }

    res.status(201).json({ ...newTeam, members: allStudentIds });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const { Nome, IDGIOCO, IDCAPITANO, studentIds } = req.body;

    // 1. Retrieve existing team to get its current state and gameId if not updated
    const existingTeamData = await Team.findById(id);
    if (!existingTeamData) {
      return res.status(404).json({ message: 'Squadra non trovata.' });
    }

    const gameIdToUse = IDGIOCO || existingTeamData.IDGIOCO;

    // 2. Validate Game and get NumGiocatoriPerSquadra
    const game = await Game.findById(gameIdToUse);
    if (!game) {
      return res.status(404).json({ message: 'Gioco non trovato.' });
    }
    const requiredPlayers = game.NumGiocatoriPerSquadra;

    // 3. Validate Unique Team Name per Game (excluding current team)
    if (Nome && Nome !== existingTeamData.Nome) { // Only check if name is provided and changed
      const teamWithSameName = await Team.findByNameAndGameId(Nome, gameIdToUse);
      if (teamWithSameName && teamWithSameName.ID !== id) {
        return res.status(400).json({ message: 'Esiste già una squadra con questo nome per il gioco selezionato.' });
      }
    }

    // Ensure studentIds is an array and includes the captain
    let allStudentIds = new Set(studentIds || []);
    if (IDCAPITANO) {
      allStudentIds.add(IDCAPITANO);
    }
    allStudentIds = Array.from(allStudentIds);

    // Get current members of the team
    const currentMembers = await Team.getTeamMembers(id);

    // 4. Validate Student Participation (one student per team per game, excluding current team members)
    for (const studentId of allStudentIds) {
      if (!currentMembers.includes(studentId)) { // Only check new or changed students
        const isAlreadyInTeam = await Team.isStudentAlreadyInTeamForGame(studentId, gameIdToUse);
        if (isAlreadyInTeam) {
          return res.status(400).json({ message: `Studente con ID ${studentId} è già in un'altra squadra per questo gioco.` });
        }
      }
    }

    // 5. Validate Number of Players
    if (allStudentIds.length !== requiredPlayers) {
      return res.status(400).json({ message: `Il gioco richiede esattamente ${requiredPlayers} giocatori per squadra. Sono stati forniti ${allStudentIds.length} studenti.` });
    }

    // 6. Update the team in SQUADRA table
    const updatedTeam = await Team.update(id, { Nome, IDGIOCO: gameIdToUse, IDCAPITANO });

    // 7. Update team members in PARTECIPAZIONE_SQUADRA table
    const membersToAdd = allStudentIds.filter(sId => !currentMembers.includes(sId));
    const membersToRemove = currentMembers.filter(sId => !allStudentIds.includes(sId));

    if (membersToRemove.length > 0) {
      await Team.removeTeamMembers(id, membersToRemove);
    }
    if (membersToAdd.length > 0) {
      await Team.addTeamMembers(id, membersToAdd);
    }
    
    if (updatedTeam) {
      res.json({ ...updatedTeam, members: allStudentIds });
    } else {
      res.status(404).json({ message: 'Squadra non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTeam = async (req, res) => {
  try {
    const teamId = req.params.id;

    // Check if the team is inserted in any matches
    const teamHasMatches = await Match.hasMatches(teamId);
    if (teamHasMatches) {
      return res.status(400).json({ message: 'Impossibile eliminare la squadra: è già stata inserita in una o più partite.' });
    }

    const affectedRows = await Team.remove(teamId);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Squadra eliminata con successo.' });
    } else {
      res.status(404).json({ message: 'Squadra non trovata.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTeams,
  getTeamById,
  createTeam,
  updateTeam,
  deleteTeam,
};