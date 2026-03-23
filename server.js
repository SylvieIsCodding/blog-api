// server.js

const express = require('express');
const app     = express();
const PORT    = process.env.PORT || 3000;

app.use(express.json());

const articlesRouter = require('./routes/articles');
app.use('/api/articles', articlesRouter);

app.get('/', (req, res) => {
  res.json({
    message: '🚀 Blog API opérationnelle !',
    endpoints: {
      'GET    /api/articles'                    : 'Lister les articles',
      'GET    /api/articles/:id'                : 'Lire un article',
      'GET    /api/articles/search?query=texte' : 'Rechercher',
      'POST   /api/articles'                    : 'Créer un article',
      'PUT    /api/articles/:id'                : 'Modifier un article',
      'DELETE /api/articles/:id'                : 'Supprimer un article'
    }
  });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
