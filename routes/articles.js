// routes/articles.js

const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/articlesController');

// IMPORTANT : /search doit être AVANT /:id
router.get('/search',  controller.rechercherArticles);
router.get('/',        controller.listerArticles);
router.get('/:id',     controller.lireArticle);
router.post('/',       controller.creerArticle);
router.put('/:id',     controller.modifierArticle);
router.delete('/:id',  controller.supprimerArticle);

module.exports = router;
