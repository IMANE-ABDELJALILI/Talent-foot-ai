# ⚽ TalentFoot AI - Plateforme de Détection de Talents

## 🇲🇦 CAN Maroc 2025 - Édition Spéciale

Une plateforme web moderne et intelligente pour la détection et l'évaluation des talents de football, inspirée par la **CAN Maroc 2025**.

![TalentFoot AI](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Fonctionnalités Principales

### 📊 Tableau de Bord
- **Statistiques en temps réel** : Nombre de joueurs inscrits, matchs planifiés, score moyen
- **Top 3 des meilleurs joueurs** avec leurs performances détaillées
- **Prochains matchs** avec dates, heures et lieux
- **Animations fluides** et design premium

### ✍️ Inscription des Joueurs
- **Formulaire complet** pour l'enregistrement des joueurs
- Informations personnelles (nom, âge, nationalité)
- Données physiques (taille, poids)
- Informations sportives (poste, club, expérience)
- **Validation automatique** des données

### ⚽ Planification des Matchs
- **Création de matchs** avec sélection de stades marocains
- Gestion des dates et horaires
- **Stades disponibles** :
  - Stade Mohammed V, Casablanca
  - Complexe Sportif Prince Moulay Abdellah, Rabat
  - Stade de Marrakech
  - Stade Adrar, Agadir
  - Et plus encore...

### 🏆 Classement des Joueurs
- **Podium interactif** avec médailles d'or, d'argent et bronze
- **Système de filtrage** par poste
- **Tri multiple** : par score, nom, âge, expérience
- **Tableau détaillé** avec statistiques complètes
- **Badges de performance** : vitesse, technique, physique

## 🎨 Design & Thème

### Palette de Couleurs CAN Maroc 2025
- **Rouge** (`#c1272d`) - Couleur principale du drapeau marocain
- **Vert** (`#006233`) - Couleur secondaire du drapeau
- **Or** (`#d4af37`) - Accent premium pour les récompenses
- **Fond sombre** avec effets de glassmorphisme

### Caractéristiques Visuelles
- ✅ **Animations fluides** et micro-interactions
- ✅ **Gradients modernes** inspirés du Maroc
- ✅ **Effets de lumière** (glow effects)
- ✅ **Cartes interactives** avec hover effects
- ✅ **Design responsive** pour mobile et desktop
- ✅ **Typographie premium** (Inter font)

## 🚀 Installation & Lancement

### Prérequis
- Node.js 16+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
cd Talent_foot_ai

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173/`

### Build pour Production
```bash
npm run build
```

## 📁 Structure du Projet

```
Talent_foot_ai/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # En-tête avec navigation
│   │   ├── Dashboard.jsx        # Tableau de bord principal
│   │   ├── PlayerForm.jsx       # Formulaire d'inscription
│   │   ├── MatchScheduler.jsx   # Planification des matchs
│   │   └── PlayerRanking.jsx    # Classement des joueurs
│   ├── App.jsx                  # Composant principal
│   ├── App.css                  # Styles de l'application
│   ├── index.css                # Styles globaux & thème
│   └── main.jsx                 # Point d'entrée
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Données Collectées

### Informations Joueur
- Nom complet
- Âge
- Poste (Gardien, Défenseur, Milieu, Attaquant)
- Taille et poids
- Expérience (années)
- Club actuel et précédents
- Nationalité
- Contact (email, téléphone)
- Réalisations sportives

### Statistiques de Performance
- **Vitesse** (0-100)
- **Technique** (0-100)
- **Physique** (0-100)
- **Tactique** (0-100)
- **Mental** (0-100)
- **Score Global** (0-100)

## 🔮 Fonctionnalités Futures

- [ ] Intégration d'une vraie IA pour l'analyse vidéo
- [ ] Backend avec base de données (MongoDB/PostgreSQL)
- [ ] Authentification des utilisateurs (joueurs, coachs, recruteurs)
- [ ] Upload et analyse de vidéos de matchs
- [ ] Système de notifications
- [ ] Export des rapports en PDF
- [ ] Comparaison de joueurs
- [ ] Graphiques de progression
- [ ] Mode multilingue (Français, Arabe, Anglais)

## 🛠️ Technologies Utilisées

- **React 18.3** - Framework JavaScript
- **Vite 7.3** - Build tool ultra-rapide
- **CSS3** - Styling avec variables CSS et animations
- **JavaScript ES6+** - Logique applicative

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🎓 Inspiration

Ce projet s'inspire de :
- **CAN Maroc 2025** - Identité visuelle du tournoi
- **Drapeau Marocain** - Palette de couleurs rouge et vert
- **Plateformes modernes** de scouting sportif
- **Intelligence Artificielle** pour l'évaluation objective

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- Équipe de développement TalentFoot AI
- Communauté React
- Designers de la CAN Maroc 2025
- Tous les passionnés de football marocain

---

**Développé avec ❤️ pour le football marocain et la CAN 2025** 🇲🇦⚽

Pour toute question ou suggestion : [contact@talentfoot.ai](mailto:contact@talentfoot.ai)
