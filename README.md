# MyEpitech – Safari Extension

Extension Safari permettant d’afficher automatiquement les **pourcentages de TA** sur **MyEpitech**.

> ⚠️ Apple ne permet pas l’installation directe d’extensions Safari sans passer par le Mac App Store (compte développeur payant).  
> Cette méthode est **100 % gratuite**, mais nécessite **Xcode**.

---

## ✨ Fonctionnalités

- Calcul automatique des pourcentages de TA
- Affichage directement sur les pages MyEpitech
- Aucune donnée personnelle collectée
- Fonctionne uniquement sur `*.epitech.eu`

---

## 🧩 Prérequis

- macOS
- Safari ≥ 14
- **Xcode** (gratuit sur le Mac App Store)

---

## 🚀 Installation (Safari – macOS)

### 1️⃣ Cloner le projet

- git clone https://github.com/TON_USER/myepitech-safari-extension.git
- cd myepitech-safari-extension/safari

### 2️⃣ Ouvrir le projet dans Xcode

- Ouvrir MyEpitech.xcodeproj
- Sélectionner le scheme MyEpitech (macOS) (en haut à gauche)
- Cliquer sur ▶️ Run

`Une application “MyEpitech” va s’ouvrir : c’est normal, elle sert de conteneur à l’extension Safari`

### 3️⃣ Autoriser les extensions locales dans Safari

- Safari → Réglages → Avancés
- Cocher Afficher le menu Développeur
- Dans la barre du haut : Développeur → Autoriser les extensions non signées
- Quitter Safari (Cmd + Q) puis le relancer

### 4️⃣ Activer l’extension

- Safari → Réglages → Extensions
- Activer MyEpitech
- Autoriser l’accès aux sites *.epitech.eu

### 5️⃣ Tester

- Ouvrir https://my.epitech.eu
- Recharger la page (Cmd + R)
- Les pourcentages doivent s’afficher automatiquement 🎉
