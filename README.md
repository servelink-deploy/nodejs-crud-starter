# Node.js CRUD Starter - API TypeScript

API REST Node.js professionnelle avec Express, TypeScript, architecture MVC et validation complète.

## 🚀 Fonctionnalités

- **TypeScript** : Typage statique pour un code robuste
- **Architecture MVC** : Séparation claire Controllers/Services/Routes
- **CRUD complet** : Créer, Lire, Mettre à jour et Supprimer des utilisateurs
- **Pagination** : Support de page/limit pour les listes
- **Recherche** : Recherche d'utilisateurs par nom ou email
- **Validation** : Validation stricte avec express-validator
- **Rate Limiting** : Protection contre les abus
- **Sécurité** : Helmet, CORS, gestion d'erreurs
- **Pool de connexions** : Gestion optimisée des connexions PostgreSQL
- **Graceful shutdown** : Fermeture propre des connexions

## 📋 Prérequis

- Node.js 18+
- PostgreSQL (hébergé en ligne)
- npm ou yarn

## 🔧 Installation

1. Cloner le projet
2. Installer les dépendances :
```bash
npm install
```

3. Configurer les variables d'environnement :
```bash
cp .env.example .env
```

4. Modifier le fichier `.env` :
```
DATABASE_URL=postgresql://user:password@host:port/database
PORT=8000
NODE_ENV=production
```

5. Compiler le TypeScript :
```bash
npm run build
```

## 🏃 Démarrage

### Développement (avec hot reload)
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## 📡 API Endpoints

### Health Check
```http
GET /health
```

**Réponse** :
```json
{
  "status": "healthy",
  "database": "connected",
  "service": "nodejs-crud-api"
}
```

### Créer un utilisateur
```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+33612345678"
}
```

**Réponse** :
```json
{
  "message": "Utilisateur créé avec succès",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+33612345678",
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z"
  }
}
```

### Récupérer tous les utilisateurs (avec pagination)
```http
GET /api/users?page=1&limit=20
```

**Paramètres** :
- `page` : Numéro de page (défaut 1)
- `limit` : Nombre d'utilisateurs (défaut 20, max 100)

**Réponse** :
```json
{
  "data": [...],
  "total": 150,
  "page": 1,
  "limit": 20,
  "totalPages": 8
}
```

### Rechercher des utilisateurs
```http
GET /api/users/search?q=john
```

**Réponse** :
```json
{
  "results": [...],
  "count": 5
}
```

### Récupérer un utilisateur par ID
```http
GET /api/users/1
```

### Mettre à jour un utilisateur
```http
PUT /api/users/1
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+33698765432"
}
```

### Supprimer un utilisateur
```http
DELETE /api/users/1
```

## 📦 Structure du projet

```
nodejs-crud-starter/
├── src/
│   ├── config/
│   │   └── database.ts          # Configuration PostgreSQL
│   ├── controllers/
│   │   └── user.controller.ts   # Contrôleurs utilisateur
│   ├── middleware/
│   │   ├── errorHandler.ts      # Gestion des erreurs
│   │   └── validation.ts        # Validation des requêtes
│   ├── routes/
│   │   └── user.routes.ts       # Routes utilisateur
│   ├── services/
│   │   └── user.service.ts      # Logique métier
│   ├── types/
│   │   └── user.ts              # Types TypeScript
│   └── index.ts                 # Point d'entrée
├── dist/                        # Code compilé (généré)
├── package.json                 # Dépendances et scripts
├── tsconfig.json               # Configuration TypeScript
├── .env.example                # Template des variables
├── .gitignore                  # Fichiers à ignorer
└── README.md                   # Documentation
```

## 🛡️ Sécurité et Performance

### Sécurité
- **Helmet** : Headers de sécurité HTTP
- **CORS** : Configuration cross-origin
- **Rate Limiting** : 100 requêtes/15 minutes
- **Validation** : Validation stricte avec express-validator
- **Sanitization** : Nettoyage des entrées utilisateur
- **Error Handling** : Gestion centralisée des erreurs

### Performance
- **Pool de connexions** : Max 20 connexions PostgreSQL
- **Index DB** : Index sur la colonne email
- **TypeScript** : Compilation optimisée
- **Graceful shutdown** : Fermeture propre des connexions

### Validation des données
- **Nom** : 1-255 caractères, requis
- **Email** : Format email valide, unique, requis
- **Téléphone** : Max 50 caractères, optionnel
- **ID** : Entier positif
- **Pagination** : page ≥ 1, limit 1-100

## 🎯 Gestion des erreurs

L'API retourne des réponses JSON structurées :

- **400** : Erreur de validation
- **404** : Ressource non trouvée
- **409** : Conflit (email déjà existant)
- **429** : Trop de requêtes (rate limit)
- **500** : Erreur serveur

**Exemple d'erreur de validation** :
```json
{
  "error": "Erreur de validation",
  "details": [
    {
      "msg": "L'email doit être valide",
      "param": "email",
      "location": "body"
    }
  ]
}
```

## 📝 Scripts disponibles

```bash
npm run dev          # Développement avec hot reload
npm run build        # Compiler TypeScript
npm start            # Démarrer en production
npm run lint         # Vérifier le code avec ESLint
```

## 🌐 Déploiement

Configuration pour votre plateforme :
- **Build command** : `npm install && npm run build`
- **Start command** : `npm start`

Variables d'environnement requises :
- `DATABASE_URL` : URL de connexion PostgreSQL
- `PORT` : Port d'écoute (optionnel, défaut 8000)
- `NODE_ENV` : Environnement (production/development)

## 📝 Best Practices

- **TypeScript** : Typage strict pour éviter les erreurs
- **Architecture MVC** : Séparation claire des responsabilités
- **Validation** : Validation à tous les niveaux
- **Error Handling** : Gestion centralisée avec classes d'erreur
- **Async/Await** : Gestion moderne des opérations asynchrones
- **Pool de connexions** : Réutilisation des connexions DB
- **Graceful shutdown** : Fermeture propre sur SIGTERM/SIGINT
- **Security headers** : Protection avec Helmet
- **Rate limiting** : Protection contre les abus

## 🔍 Avantages TypeScript

- **Type Safety** : Détection des erreurs à la compilation
- **IntelliSense** : Autocomplétion dans l'IDE
- **Refactoring** : Refactoring sûr et facile
- **Documentation** : Types comme documentation
- **Maintenabilité** : Code plus facile à maintenir
- **Scalabilité** : Architecture robuste pour grandes applications

## 🆚 Différences avec les autres projets

Node.js + TypeScript offre :
- Typage statique vs JavaScript dynamique
- Architecture MVC moderne
- Validation avec express-validator
- Pool de connexions optimisé
- Graceful shutdown intégré
- Écosystème npm riche
- Performance élevée (V8 engine)
- Parfait pour les applications temps réel

## 🔧 Développement

### Ajouter une nouvelle route
1. Créer le type dans `src/types/`
2. Ajouter la méthode dans `src/services/`
3. Créer le contrôleur dans `src/controllers/`
4. Ajouter la validation dans `src/middleware/validation.ts`
5. Définir la route dans `src/routes/`

### Tester l'API
Utilisez le fichier `test_api.http` avec l'extension REST Client de VS Code.
