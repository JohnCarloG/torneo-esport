-- SQL Script for Test Data (test_data.sql)

-- This script inserts sample data into the database tables
-- to facilitate testing of the Torneo E-Sport application.

-- Before running this script, ensure your database schema includes:
-- 1. GIOCO table with a 'NumGiocatoriPerSquadra' column.
-- 2. PARTITA table with 'IDVINCITORE', 'Round', 'IDPARTITAPRECEDENTE1', 'IDPARTITAPRECEDENTE2', 'IDSTUDENTECOMMENTATORE' columns.
-- 3. PARTECIPAZIONE_SQUADRA join table.

-- Clear existing data (optional, for fresh test environment)
-- CAUTION: This will delete all existing data in these tables.
-- DELETE FROM PARTECIPAZIONE_SQUADRA;
-- DELETE FROM SQUADRA1;
-- DELETE FROM SQUADRA2;
-- DELETE FROM PARTITA;
-- DELETE FROM SQUADRA;
-- DELETE FROM GIOCO;
-- DELETE FROM STUDENTE;
-- DELETE FROM DOCENTE;

-- Insert Sample Games (Videogiochi)
INSERT INTO GIOCO (ID, Nome, Obiettivo, NumGiocatoriPerSquadra) VALUES
(1, 'League of Legends', 'Distruggere il Nexus nemico', 5),
(2, 'Valorant', 'Piazzare o disinnescare la Spike', 5),
(3, 'Chess', 'Fare scacco matto', 1);

-- Insert Sample Students (Studenti)
INSERT INTO STUDENTE (ID, Nome, Cognome, CF, Classe) VALUES
(101, 'Mario', 'Rossi', 'MRORSS01A01F205H', '3A INF'),
(102, 'Luigi', 'Verdi', 'LGIVRD02B02F205I', '3A INF'),
(103, 'Anna', 'Bianchi', 'NNABNC03C03F205J', '3B INF'),
(104, 'Paolo', 'Neri', 'PAOLNR04D04F205K', '3B INF'),
(105, 'Chiara', 'Gialli', 'CHRGLL05E05F205L', '4A INF'),
(106, 'Marco', 'Blu', 'MRCBLU06F06F205M', '4A INF'),
(107, 'Giulia', 'Rosa', 'GLIRSA07G07F205N', '4B INF'),
(108, 'Luca', 'Grigi', 'LCAGRG08H08F205O', '4B INF'),
(109, 'Sara', 'Marroni', 'SRAMRR09I09F205P', '5A INF'),
(110, 'Davide', 'Viola', 'DVDVLA10J10F205Q', '5A INF'),
(111, 'Elena', 'Arancioni', 'ELNRNC11K11F205R', '5B INF');

-- Insert Sample Teachers (Docenti Supervisori)
INSERT INTO DOCENTE (ID, Nome, Cognome) VALUES
(201, 'Prof. Giovanni', 'Esposito'),
(202, 'Prof.ssa Laura', 'Russo'),
(203, 'Prof. Marco', 'Ferrari');

-- Insert Sample Teams (Squadre) for League of Legends (IDGIOCO = 1, NumGiocatoriPerSquadra = 5)
INSERT INTO SQUADRA (ID, Nome, IDGIOCO, IDCAPITANO) VALUES
(301, 'Team Alpha LoL', 1, 101),
(302, 'Team Beta LoL', 1, 106);

-- Insert members for Team Alpha LoL (ID 301)
INSERT INTO PARTECIPAZIONE_SQUADRA (ID_SQUADRA, ID_STUDENTE) VALUES
(301, 101), (301, 102), (301, 103), (301, 104), (301, 105);

-- Insert members for Team Beta LoL (ID 302)
INSERT INTO PARTECIPAZIONE_SQUADRA (ID_SQUADRA, ID_STUDENTE) VALUES
(302, 106), (302, 107), (302, 108), (302, 109), (302, 110);

-- Insert Sample Teams (Squadre) for Valorant (IDGIOCO = 2, NumGiocatoriPerSquadra = 5)
INSERT INTO SQUADRA (ID, Nome, IDGIOCO, IDCAPITANO) VALUES
(303, 'Valorant Vipers', 2, 101),
(304, 'Phoenix Force', 2, 106);

-- Insert members for Valorant Vipers (ID 303)
INSERT INTO PARTECIPAZIONE_SQUADRA (ID_SQUADRA, ID_STUDENTE) VALUES
(303, 101), (303, 102), (303, 103), (303, 104), (303, 105);

-- Insert members for Phoenix Force (ID 304)
INSERT INTO PARTECIPAZIONE_SQUADRA (ID_SQUADRA, ID_STUDENTE) VALUES
(304, 106), (304, 107), (304, 108), (304, 109), (304, 110);


-- Insert Sample Matches (Partite) for League of Legends (Game ID 1)
-- Round: Quarti (Quarter Finals)
INSERT INTO PARTITA (ID, Data, Ora, IDDOCENTE, IDSquadra1, IDSquadra2, Round, IDSTUDENTECOMMENTATORE) VALUES
(401, '2025-12-15', '10:00:00', 201, NULL, NULL, 'Quarti', 111), -- Match 1: Placeholder teams for quarter finals
(402, '2025-12-15', '12:00:00', 202, NULL, NULL, 'Quarti', NULL),
(403, '2025-12-15', '14:00:00', 203, 301, 302, 'Quarti', NULL); -- Actual teams for Quarter Final 3

-- Insert SQUADRA1 and SQUADRA2 entries for matches with actual teams
INSERT INTO SQUADRA1 (IDPARTITA, IDSquadra, Punti1) VALUES (403, 301, NULL);
INSERT INTO SQUADRA2 (IDPARTITA, IDSquadra, Punti2) VALUES (403, 302, NULL);


-- Round: Semifinale (Semi Finals) - depends on Quarter Finals
-- These matches will have their teams filled by winners of previous matches.
-- For now, we set them as NULL or a placeholder team if the schema does not allow NULL.
INSERT INTO PARTITA (ID, Data, Ora, IDDOCENTE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2) VALUES
(404, '2025-12-18', '16:00:00', 201, 'Semifinale', 401, 402), -- Winner of 401 vs Winner of 402
(405, '2025-12-18', '18:00:00', 202, 'Semifinale', 403, NULL); -- Winner of 403 vs another team (or BYE, for simplicity, set as NULL)

-- Initial SQUADRA1 and SQUADRA2 entries for these semifinal matches
INSERT INTO SQUADRA1 (IDPARTITA, IDSquadra, Punti1) VALUES (404, NULL, NULL); -- Will be updated by winner of 401
INSERT INTO SQUADRA2 (IDPARTITA, IDSquadra, Punti2) VALUES (404, NULL, NULL); -- Will be updated by winner of 402

INSERT INTO SQUADRA1 (IDPARTITA, IDSquadra, Punti1) VALUES (405, NULL, NULL); -- Will be updated by winner of 403
INSERT INTO SQUADRA2 (IDPARTITA, IDSquadra, Punti2) VALUES (405, NULL, NULL); -- Placeholder


-- Round: Finale (Finals) - depends on Semi Finals
INSERT INTO PARTITA (ID, Data, Ora, IDDOCENTE, Round, IDPARTITAPRECEDENTE1, IDPARTITAPRECEDENTE2) VALUES
(406, '2025-12-20', '20:00:00', 203, 'Finale', 404, 405); -- Winner of 404 vs Winner of 405

-- Initial SQUADRA1 and SQUADRA2 entries for the final match
INSERT INTO SQUADRA1 (IDPARTITA, IDSquadra, Punti1) VALUES (406, NULL, NULL); -- Will be updated by winner of 404
INSERT INTO SQUADRA2 (IDPARTITA, IDSquadra, Punti2) VALUES (406, NULL, NULL); -- Will be updated by winner of 405


-- Example of a completed match (Quarter Final 3)
-- Assuming Team 301 wins against Team 302
UPDATE PARTITA SET Punti1 = 15, Punti2 = 10, IDVINCITORE = 301 WHERE ID = 403;
UPDATE SQUADRA1 SET Punti1 = 15 WHERE IDPARTITA = 403;
UPDATE SQUADRA2 SET Punti2 = 10 WHERE IDPARTITA = 403;

-- Trigger propagation after updating match 403
-- This means IDSquadra1 of match 405 (semifinal) should be updated to 301 (winner of 403)
UPDATE SQUADRA1 SET IDSquadra = 301 WHERE IDPARTITA = 405;
