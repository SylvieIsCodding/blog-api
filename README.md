# 📝 Blog API — INF222 TAF1

API REST backend pour gérer un blog simple, développée avec Node.js et Express.

## 🛠️ Technologies utilisées
- **Node.js + Express** — serveur web
- **JSON file** — base de données légère (aucune dépendance native)

## ⚙️ Installation

```bash
git clone https://github.com/TON_USERNAME/blog-api.git
cd blog-api
npm install
node server.js
```

Le serveur tourne sur **http://localhost:3000**

---

## 📡 Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/articles` | Lister tous les articles |
| GET | `/api/articles/:id` | Lire un article |
| GET | `/api/articles/search?query=texte` | Rechercher |
| POST | `/api/articles` | Créer un article |
| PUT | `/api/articles/:id` | Modifier un article |
| DELETE | `/api/articles/:id` | Supprimer un article |

### Exemple — Créer un article (POST)
```json
{
  "titre": "Mon premier article",
  "contenu": "Contenu de l'article...",
  "auteur": "Marielle",
  "categorie": "Technologie",
  "tags": ["Node.js", "API"]
}
```

### Filtres disponibles (GET)
```
GET /api/articles?categorie=Technologie
GET /api/articles?auteur=Marielle
GET /api/articles?date=2026-03-23
```

## ✅ Codes HTTP
| Code | Signification |
|------|--------------|
| 200 | OK |
| 201 | Article créé |
| 400 | Données invalides |
| 404 | Article introuvable |
| 500 | Erreur serveur |
