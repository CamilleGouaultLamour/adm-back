# ADM - Back service

# Versioning

- Node: v20.18.1

# Se connecter à la base de données

### 1. Le fichier .env

**Créez un fichier .env à la racine du projet avec les variables suivantes :**

- MYSQL_ROOT_PASSWORD = ton_mot_de_passe_root
- MYSQL_DATABASE = ta_bdd
- MYSQL_USER = ton_utilisateur
- MYSQL_PASSWORD = ton_mot_de_passe
- DATABASE_URL = "mysql://ton_utilisateur:ton_mot_de_passe@localhost:3306/ta_bdd"

---

### 2. Lancement de la base de données

**Lancez le conteneur docker se situant à la racine du projet.**

```
docker compose up -d
```

---

### 3. Gérez les accès à la base de données

**Accordez les privilèges nécessaires à l'utilisateur sur la base de données.**

```shell
docker exec -it adm-mysql mysql -u root -p
# Entrez le mot de passe root
```

```sql
GRANT ALL PRIVILEGES ON . TO 'ton_utilisateur'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
```

---

### 4. Importation du schéma prisma

**Procédez à la création des tables dans votre base de données avec Prisma.**

```
npm i
npx prisma migrate dev --name init
npx prisma generate
```

---

# Créer et appliquer une migration à la base de données

### 1. Créer une migration

```sh
# Entrée dans le conteneur
docker exec -it adm-back bash

# Migration
npx prisma migrate dev --name nom_de_la_migration
```

La migration est normalement exécutée directement. Si ce n'est pas le cas, passez à l'étape suivante.

### 2. Appliquer la migration

```sh
# Entrée dans le conteneur
docker exec -it adm-back bash

# Appliquer la migration
npx prisma migrate generate
```

# Lancer les tests

```sh
npm run test
```
