# 📦 ADM - Back Service

Service backend de l'application **ADM**, construit avec **Node.js**, **Prisma ORM** et une base **MySQL**, le tout conteneurisé via **Docker Compose**.

---

## 📚 Table des matières

- [🚀 Stack Technique](#-stack-technique)
- [📦 Installation des dépendances](#-installation-des-dépendances)
- [🛠️ Configuration de la base de données](#️-configuration-de-la-base-de-données)
- [🔐 Sécurité](#-sécurité)
- [🤖 Génération des résumés par IA](#-génération-des-résumés-par-ia)
- [🧱 Gérer les migrations Prisma](#-gérer-les-migrations-prisma)
- [🧪 Lancer les tests](#-lancer-les-tests)
- [📎 Remarques](#-remarques)
- [📖 Références](#-références)

---

## 🚀 Stack Technique

- **Node.js** : `v20.18.1`
- **ORM** : [Prisma](https://www.prisma.io/)
- **Base de données** : MySQL (via Docker)
- **Conteneurisation** : Docker & Docker Compose

---

## 📦 Installation des dépendances

```bash
npm install
```

---

## 🛠️ Configuration de la base de données

### 1. Créer le fichier `.env`

À la racine du projet, créez un fichier `.env` :

```dotenv
MYSQL_ROOT_PASSWORD=ton_mot_de_passe_root
MYSQL_DATABASE=ta_bdd
MYSQL_USER=ton_utilisateur
MYSQL_PASSWORD=ton_mot_de_passe
DATABASE_URL="mysql://ton_utilisateur:ton_mot_de_passe@adm-mysql/ta_bdd"
NODE_ENV=development
JWT_SECRET=PleaseUseAVeryLongKey
```

> ℹ️ Remplacez chaque valeur par vos propres identifiants.  
> 📝 `adm-mysql` est le **nom du conteneur Docker** de la base de données référencé dans `docker-compose.yml`.

---

### 2. Démarrer les services Docker

```bash
docker compose up -d
```

---

### 3. Accorder les privilèges à l’utilisateur MySQL

Ouvrir un shell dans le conteneur MySQL :

```bash
docker exec -it adm-mysql mysql -u root -p
# Entrez le mot de passe root
```

Puis exécutez les commandes SQL suivantes :

```sql
GRANT ALL PRIVILEGES ON *.* TO 'ton_utilisateur'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
```

---

### 4. Initialiser le schéma Prisma

Depuis le conteneur `adm-back` :

```bash
docker exec -it adm-back bash
npx prisma migrate dev --name init
```

---

### 5. Ajout de données de test

Pour ajouter des données de test, exécutez la commande suivante dans le conteneur `adm-back` :

```bash
npm run seed motdepasse_utilisateur
```

> 🔁 Assurez-vous que le script `seed` est bien configuré dans le `package.json` et référencé dans `prisma/seed.ts` ou équivalent.

---

## 🔐 Sécurité

Définissez une clé secrète JWT dans votre fichier `.env` :

```dotenv
JWT_SECRET=PleaseUseAVeryLongKey
```

> 🔒 Utilisez une clé aléatoire et complexe pour garantir la sécurité des tokens.

---

## 🤖 Génération des résumés par IA

1. Créez un compte sur [openrouter.ai](https://openrouter.ai)
2. Générez une **clé API** : [https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)
3. Ajoutez les variables suivantes à votre `.env` :

```dotenv
OPENROUTER_API_KEY=ton_token_ici
OPENROUTER_API_URL=https://openrouter.ai/api/v1/chat/completions
```

---

## 🧱 Gérer les migrations Prisma

### 1. Créer une migration

```bash
docker exec -it adm-back bash
npx prisma migrate dev --name nom_de_la_migration
```

### 2. Générer les fichiers client Prisma

```bash
docker exec -it adm-back bash
npx prisma generate
```

---

## 🧪 Lancer les tests

```bash
npm run test
```

---

## 📎 Remarques

- ✅ Tous les conteneurs doivent être actifs (`docker ps`) avant d’exécuter des commandes Prisma.
- 🐳 Les commandes Prisma doivent être exécutées **depuis le conteneur `adm-back`**.
- 🔁 Pensez à créer des **scripts NPM** dans `package.json` pour simplifier les commandes fréquentes (ex: `npm run dev`, `npm run migrate`).

---

## 📖 Références

- [Documentation Prisma](https://www.prisma.io/docs)
- [Node.js](https://nodejs.org/en/)
- [Docker Compose](https://docs.docker.com/compose/)
- [OpenRouter](https://openrouter.ai/)

---
🧱 Développé par :
- BAYCHE Baptiste
- GOUAULT--LAMOUR Camille
- LE NY Liam
- MALIVET Ervan