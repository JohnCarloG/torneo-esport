const pool = require('../services/db');

const createTablesQueries = [
`
CREATE TABLE IF NOT EXISTS DOCENTE (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(255),
    Cognome VARCHAR(255)
);
`,
`
CREATE TABLE IF NOT EXISTS STUDENTE (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(255),
    Cognome VARCHAR(255),
    CF VARCHAR(16) UNIQUE,
    Classe VARCHAR(10)
);
`,
`
CREATE TABLE IF NOT EXISTS GIOCO (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(255) UNIQUE,
    Obiettivo TEXT
);
`,
`
CREATE TABLE IF NOT EXISTS SQUADRA (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(255),
    IDGIOCO INT,
    IDCAPITANO INT,
    FOREIGN KEY (IDGIOCO) REFERENCES GIOCO(ID) ON DELETE SET NULL,
    FOREIGN KEY (IDCAPITANO) REFERENCES STUDENTE(ID) ON DELETE SET NULL,
    UNIQUE (Nome, IDGIOCO)
);
`,
`
CREATE TABLE IF NOT EXISTS PARTITA (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Data DATE,
    Ora TIME,
    IDDOCENTE INT,
    FOREIGN KEY (IDDOCENTE) REFERENCES DOCENTE(ID) ON DELETE SET NULL
);
`,
`
CREATE TABLE IF NOT EXISTS PARTECIPA (
    IDPARTITA INT,
    IDSQUADRA INT,
    PRIMARY KEY (IDPARTITA, IDSQUADRA),
    FOREIGN KEY (IDPARTITA) REFERENCES PARTITA(ID) ON DELETE CASCADE,
    FOREIGN KEY (IDSQUADRA) REFERENCES SQUADRA(ID) ON DELETE CASCADE
);
`,
`
CREATE TABLE IF NOT EXISTS SQUADRA1 (
    IDPARTITA INT PRIMARY KEY,
    IDSQUADRA INT,
    Punti1 INT,
    FOREIGN KEY (IDPARTITA) REFERENCES PARTITA(ID) ON DELETE CASCADE,
    FOREIGN KEY (IDSQUADRA) REFERENCES SQUADRA(ID) ON DELETE CASCADE
);
`,
`
CREATE TABLE IF NOT EXISTS SQUADRA2 (
    IDPARTITA INT PRIMARY KEY,
    IDSQUADRA INT,
    Punti2 INT,
    FOREIGN KEY (IDPARTITA) REFERENCES PARTITA(ID) ON DELETE CASCADE,
    FOREIGN KEY (IDSQUADRA) REFERENCES SQUADRA(ID) ON DELETE CASCADE
);
`,
`
CREATE TABLE IF NOT EXISTS PRECEDE (
    IDPARTITA_PRECEDENTE INT,
    IDPARTITA_SUCCESSIVA INT,
    PRIMARY KEY (IDPARTITA_PRECEDENTE, IDPARTITA_SUCCESSIVA),
    FOREIGN KEY (IDPARTITA_PRECEDENTE) REFERENCES PARTITA(ID) ON DELETE CASCADE,
    FOREIGN KEY (IDPARTITA_SUCCESSIVA) REFERENCES PARTITA(ID) ON DELETE CASCADE
);
`,
`
CREATE TABLE IF NOT EXISTS COMMENTO (
    IDCOMMENTO INT PRIMARY KEY AUTO_INCREMENT,
    Testo TEXT,
    IDSTUDENTE INT,
    IDPARTITA INT,
    FOREIGN KEY (IDSTUDENTE) REFERENCES STUDENTE(ID) ON DELETE SET NULL,
    FOREIGN KEY (IDPARTITA) REFERENCES PARTITA(ID) ON DELETE SET NULL
);
`,
`
CREATE TABLE IF NOT EXISTS GIOCA (
    IDSQUADRA INT,
    IDGIOCO INT,
    PRIMARY KEY (IDSQUADRA, IDGIOCO),
    FOREIGN KEY (IDSQUADRA) REFERENCES SQUADRA(ID) ON DELETE CASCADE,
    FOREIGN KEY (IDGIOCO) REFERENCES GIOCO(ID) ON DELETE CASCADE
);
`
];

const createTables = async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    console.log("Transaction started.");

    for (const query of createTablesQueries) {
      await connection.query(query);
      console.log("Executed: " + query.substring(0, 50).replace(/\\n/g, ' ') + '...');
    }

    await connection.commit();
    console.log("Transaction committed.");
    res.status(200).send('Tabelle create con successo.');
  } catch (error) {
    console.error('Errore durante la creazione delle tabelle:', error);
    if (connection) {
      await connection.rollback();
      console.log("Transaction rolled back.");
    }
    res.status(500).send('Errore durante la creazione delle tabelle.');
  } finally {
    if (connection) {
      connection.release();
      console.log("Connection released.");
    }
  }
};

module.exports = {
  createTables,
};
