// controllers/articlesController.js

const { lire, sauvegarder } = require('../db/database');

// POST /api/articles — Créer un article
const creerArticle = (req, res) => {
  const { titre, contenu, auteur, date, categorie, tags } = req.body;

  if (!titre || titre.trim() === '')
    return res.status(400).json({ erreur: 'Le titre est obligatoire.' });
  if (!contenu || contenu.trim() === '')
    return res.status(400).json({ erreur: 'Le contenu est obligatoire.' });
  if (!auteur || auteur.trim() === '')
    return res.status(400).json({ erreur: "L'auteur est obligatoire." });

  const db = lire();

  const nouvelArticle = {
    id        : db.nextId++,
    titre     : titre.trim(),
    contenu   : contenu.trim(),
    auteur    : auteur.trim(),
    date      : date || new Date().toISOString().split('T')[0],
    categorie : categorie || 'Général',
    tags      : Array.isArray(tags) ? tags : []
  };

  db.articles.push(nouvelArticle);
  sauvegarder(db);

  res.status(201).json({ message: 'Article créé avec succès !', id: nouvelArticle.id });
};

// GET /api/articles — Lister (avec filtres optionnels)
const listerArticles = (req, res) => {
  const { categorie, auteur, date } = req.query;
  let { articles } = lire();

  if (categorie) articles = articles.filter(a => a.categorie === categorie);
  if (auteur)    articles = articles.filter(a => a.auteur === auteur);
  if (date)      articles = articles.filter(a => a.date === date);

  res.status(200).json({ articles });
};

// GET /api/articles/search?query=texte
const rechercherArticles = (req, res) => {
  const { query } = req.query;

  if (!query || query.trim() === '')
    return res.status(400).json({ erreur: 'Le paramètre query est requis.' });

  const { articles } = lire();
  const motCle = query.toLowerCase();
  const resultats = articles.filter(a =>
    a.titre.toLowerCase().includes(motCle) ||
    a.contenu.toLowerCase().includes(motCle)
  );

  res.status(200).json({ articles: resultats });
};

// GET /api/articles/:id
const lireArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const { articles } = lire();
  const article = articles.find(a => a.id === id);

  if (!article)
    return res.status(404).json({ erreur: `Article #${id} introuvable.` });

  res.status(200).json(article);
};

// PUT /api/articles/:id
const modifierArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const db = lire();
  const index = db.articles.findIndex(a => a.id === id);

  if (index === -1)
    return res.status(404).json({ erreur: `Article #${id} introuvable.` });

  const { titre, contenu, categorie, tags } = req.body;
  const article = db.articles[index];

  if (titre)    article.titre     = titre;
  if (contenu)  article.contenu   = contenu;
  if (categorie) article.categorie = categorie;
  if (tags)     article.tags      = Array.isArray(tags) ? tags : [];

  sauvegarder(db);
  res.status(200).json({ message: `Article #${id} modifié avec succès.` });
};

// DELETE /api/articles/:id
const supprimerArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const db = lire();
  const index = db.articles.findIndex(a => a.id === id);

  if (index === -1)
    return res.status(404).json({ erreur: `Article #${id} introuvable.` });

  db.articles.splice(index, 1);
  sauvegarder(db);
  res.status(200).json({ message: `Article #${id} supprimé avec succès.` });
};

module.exports = {
  creerArticle,
  listerArticles,
  rechercherArticles,
  lireArticle,
  modifierArticle,
  supprimerArticle
};
