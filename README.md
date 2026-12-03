# Riad Atlas — Site vitrine et demandes de réservation

Site responsive en HTML, CSS et JavaScript, prêt à être personnalisé et publié sur GitHub Pages.

## Contenu
- `index.html` : accueil, présentation, chambres, formulaire de réservation, téléphone, WhatsApp et adresse.
- `admin.html` : espace administration pour consulter, confirmer, refuser, supprimer et exporter les demandes.
- `style.css`, `admin.css`, `script.js`, `admin.js` : styles et fonctionnalités.

## Personnalisation avant publication
Ouvrez `script.js` et modifiez :
- `phone` : numéro affiché et lien d’appel.
- `whatsapp` : numéro international sans `+` ni espaces.
- `address` : adresse réelle du riad.
- `rooms` : noms, descriptions, prix en DH, capacité et photos.

Remplacez également le nom « Riad Atlas » dans les fichiers HTML par le vrai nom de l’établissement. Les photos actuelles sont des images distantes d’Unsplash ; remplacez-les par vos propres photos pour un résultat fidèle.

## Tester sur votre ordinateur
Ouvrez `index.html` dans un navigateur. Faites une demande, puis ouvrez `admin.html`.
Identifiants de démonstration :
- Utilisateur : `admin`
- Mot de passe : `RiadAtlas2026!`

## Publication GitHub Pages
1. Créez un dépôt GitHub.
2. Décompressez ce dossier et envoyez tous les fichiers à la racine du dépôt.
3. Dans GitHub : **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
4. Votre site sera publié sur l’adresse GitHub Pages indiquée par GitHub.

## IMPORTANT — Limite de cette version
Cette version est un prototype front-end. Les demandes sont enregistrées dans le `localStorage` du navigateur utilisé. Elles ne sont **pas envoyées à un serveur** : un visiteur et l’administrateur utilisant des appareils différents ne partageront donc pas les réservations. La page admin et son mot de passe de démonstration ne constituent pas une sécurité réelle.

Pour recevoir les réservations de tous les visiteurs et les gérer depuis n’importe quel appareil, il faudra connecter une base de données et une API avec authentification sécurisée (par exemple Laravel + MySQL), puis déployer le backend. Ne collectez pas de véritables réservations ou données personnelles avec cette version de démonstration.
