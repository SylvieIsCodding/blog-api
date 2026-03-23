// db/database.js
// Base de données simple basée sur un fichier JSON
// Pas besoin de SQLite ou de compilation native !

const fs   = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'articles.json');

// Initialise le fichier JSON s'il n'existe pas
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ articles: [], nextId: 1 }, null, 2));
}

// Lire toute la base
const lire = () => {
  const contenu = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(contenu);
};

// Sauvegarder toute la base
const sauvegarder = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

module.exports = { lire, sauvegarder };
