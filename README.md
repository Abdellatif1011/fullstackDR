
# 📘 **Guide d'installation sur une autre machine**

````markdown
# 🚀 Guide d’installation – Projet Fullstack Django + React

Ce document explique **comment lancer ce projet sur n’importe quelle machine** : Windows, Linux ou macOS.

---

# 📦 1. Prérequis

Assurez-vous que la machine possède :

### 🔹 Backend (Django)
- Python 3.9 ou plus
- pip installé
- virtualenv (optionnel mais recommandé)

### 🔹 Frontend (React)
- Node.js (version LTS recommandée : 18+)
- npm ou yarn

---

# 📥 2. Récupérer le projet

Cloner le repo GitHub :

```bash
git clone <URL_DU_REPO>
cd <nom_du_projet>
````

---

# 🐍 3. Installation du backend (Django)

Aller dans le dossier backend :

```bash
cd backend
```

Créer un environnement virtuel :

Windows :

```bash
python -m venv env
env\Scripts\activate
```

Linux / macOS :

```bash
python3 -m venv env
source env/bin/activate
```

Installer les dépendances :

```bash
pip install -r requirements.txt
```

Si le fichier `requirements.txt` n’existe pas :

```bash
pip install django djangorestframework django-cors-headers
pip freeze > requirements.txt
```

Appliquer les migrations :

```bash
python manage.py migrate
```

Créer un super utilisateur (facultatif) :

```bash
python manage.py createsuperuser
```

Lancer le serveur Django :

```bash
python manage.py runserver
```

Backend disponible sur :

👉 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)

---

# ⚛️ 4. Installation du frontend (React)

Depuis la racine du projet :

```bash
cd ../frontend
```

Installer les dépendances :

```bash
npm install
```

Démarrer le serveur React :

```bash
npm start
```

Frontend disponible sur :

👉 [http://localhost:3000/](http://localhost:3000/)

---

# 🔗 5. Connexion entre React et Django

Par défaut, le frontend appelle l’API Django sur :

```
http://127.0.0.1:8000/api/
```

Si cela doit changer, modifier dans React :

`frontend/src/App.js` :

```javascript
fetch("http://127.0.0.1:8000/api/")
```

---

# 🚀 6. Lancer le projet complet

### 💻 Étape 1 — Lancer Django

```bash
cd backend
env\Scripts\activate   # ou source env/bin/activate
python manage.py runserver
```

### 💻 Étape 2 — Lancer React

```bash
cd frontend
npm start
```

---

# 📦 7. Build pour production (optionnel)

### Build React

```bash
cd frontend
npm run build
```

### (Option) Servir le frontend via Django

Installer :

```bash
pip install whitenoise
```

---

# 🧪 8. Tests rapides

### Backend :

```bash
python manage.py test
```

### Frontend :

```bash
npm test
```

---

# 📁 Structure du projet

```
project/
│
├── backend/
│   ├── manage.py
│   ├── backend/
│   └── apps/
│
└── frontend/
    ├── package.json
    └── src/
```

---

# ❗ Notes importantes

* NE PAS uploader le fichier `.env` (clés secrètes)
* Installer Node.js avant React
* Installer Python + pip avant Django
* Toujours activer l'environnement virtuel avant de lancer Django
* Si une erreur apparaît, supprimer puis réinstaller :

  * le dossier `env`
  * `node_modules/`



