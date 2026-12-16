# Eco Bliss Bath V2.0.0 — Automatisation des Tests & Campagne QA

Ce dépôt contient la suite de tests automatisés End-to-End (E2E) et API développée avec **Cypress** pour valider la version **2.0.0** de la boutique en ligne **Eco Bliss Bath** (en continuité des tests manuels réalisés sur la V1).

- **Auteure / Développeuse QA :** Bahar Aliakbari
- **Dépôt GitHub :** https://github.com/baharaliakbari-dot/Projet10EcoBlissBath

---

## 1. Contexte et objectif du projet

L'objectif de cette mission QA est de sécuriser la mise en production de la version **2.0.0** d'Eco Bliss Bath en automatisant les parcours critiques de l'application (disponibilité, authentification API et interface web, protection des routes commandes, parcours panier et sécurité XSS), puis d'établir un bilan de campagne accompagné d'une décision **GO** ou **NO-GO**.

---

## 2. Architecture technique et prérequis

- **Système d'exploitation :** Windows 11
- **Conteneurisation :** Docker Desktop (API Symfony + base de données MariaDB)
- **Frontend :** Angular — `http://localhost:4200` (navigation en *hash routing* `/#/`)
- **Backend / API :** Symfony — `http://localhost:8081`
- **Base de données :** MariaDB (`mariadb:11.7.2`)
- **Outils de test :** Node.js, Cypress, `@faker-js/faker`, Google Chrome

---

## 3. Installation et démarrage de l'application

### Étape 1 : Cloner le dépôt
```bash
git clone [https://github.com/baharaliakbari-dot/Projet10EcoBlissBath.git](https://github.com/baharaliakbari-dot/Projet10EcoBlissBath.git)
cd Projet10EcoBlissBath
```

### Étape 2 : Démarrer l'API Symfony et la base de données (Docker)
À la racine du projet, démarrer les conteneurs en arrière-plan :
```bash
docker compose up -d
```
- L'API Symfony démarre sur `http://localhost:8081`.
- La base de données MariaDB démarre automatiquement dans Docker.

### Étape 3 : Démarrer le frontend Angular
Dans un terminal, se placer dans le dossier `frontend`, installer les dépendances et lancer le serveur Angular :
```bash
cd ./frontend
npm install
npm start
```
- L'application web est accessible sur `http://localhost:4200/#/`.

---

## 4. Installation et exécution des tests Cypress

À la racine du projet (au niveau de `cypress.config.js`), installer les dépendances de test :
```bash
npm install
```

### Lancer les tests en mode interactif (interface graphique Cypress)
```bash
npx cypress open
```
Sélectionner **E2E Testing**, choisir le navigateur **Chrome**, puis cliquer sur le fichier de test à exécuter.

### Lancer tous les tests en ligne de commande (mode headless)
```bash
npx cypress run
```

---

## 5. Structure du projet et couverture des tests (`cypress/e2e/`)

```text
Projet10EcoBlissBath/
├── cypress/
│   ├── e2e/
│   │   ├── smoke.cy.js        # Tests de fumée (chargement accueil, API random, navigation)
│   │   ├── apiLogin.cy.js     # Tests API d'authentification (POST /login)
│   │   ├── login.cy.js        # Tests UI du formulaire de connexion (/#/login)
│   │   ├── apiOrder.cy.js     # Test de sécurité API sur les commandes sans token (GET /orders)
│   │   ├── cart.cy.js         # Tests fonctionnels du panier (ajout produit disponible & rupture de stock)
│   │   └── xss.cy.js          # Test de sécurité XSS sur fiche produit (/#/products/5)
│   ├── fixtures/              # Jeux de données de test
│   └── support/               # Commandes et configuration globale Cypress
├── frontend/                  # Application cliente Angular
├── cypress.config.js          # Configuration Cypress (baseUrl: http://localhost:4200)
├── package.json               # Dépendances et scripts Node.js
└── README.md                  # Documentation du projet
```

### Détail des scénarios exécutés

| Fichier de test | Périmètre | Description des vérifications | Résultat |
| :--- | :--- | :--- | :--- |
| `smoke.cy.js` | UI / Réseau | Vérifie le chargement de `/#/`, le statut `200` de `GET /products/random` et la navigation vers `/products` et `/login` | **PASS** |
| `apiLogin.cy.js` | API | Vérifie qu'un identifiant invalide retourne `400`/`401` et qu'un compte valide (`test2@test.fr`) retourne `200` avec un `token` JWT | **PASS** |
| `login.cy.js` | UI | Vérifie le blocage sur `/#/login` en cas d'erreur et l'accès aux fonctionnalités connectées avec un compte valide | **PASS** |
| `apiOrder.cy.js` | API Sécurité | Vérifie que `GET /orders` sans authentification renvoie `401` (`JWT Token not found`) | **PASS** |
| `cart.cy.js` | UI Fonctionnel | **Test 1 :** Ajout d'un produit en stock et redirection vers `/#/cart`<br>**Test 2 :** Vérifie que le bouton « Ajouter au panier » est désactivé (`disabled`) pour un produit en rupture de stock (`/#/products/3`) | **PASS (Test 1)**<br>**FAIL (Test 2)** |
| `xss.cy.js` | UI Sécurité | Vérifie qu'une tentative d'injection XSS sur `/#/products/5` n'exécute aucun script malveillant | **PASS** |

---

## 6. Bilan de campagne et décision de déploiement

- **Anomalie majeure détectée (`cart.cy.js` — Test 2) :**
  - **Page concernée :** Fiche produit `/#/products/3` (*Sentiments printaniers*).
  - **Comportement constaté :** L'API renvoie un stock négatif de **`-8`**, mais le bouton **« Ajouter au panier »** reste actif et cliquable (`AssertionError: Timed out retrying after 4000ms: expected '<button>' to be 'disabled'`).
  - **Impact :** Un utilisateur peut ajouter un produit indisponible au panier, entraînant une incohérence de stock et un risque de commande impossible à honorer.
  - **Action corrective attendue :** Désactiver le bouton côté frontend Angular lorsque `stock <= 0` et bloquer l'ajout au panier côté API Symfony.
- **Décision finale :** **NO-GO** pour la mise en production tant que cette anomalie bloquante n'est pas résolue et validée par un nouveau passage des tests.