//criação e conexão com o banco SQLite
const sqlite3 = require("sqlite3").verbose();

// Cria o banco
const db = new sqlite3.Database("./database.db");

// Cria a tabela "items"
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT
    )
  `);
});

module.exports = db;
