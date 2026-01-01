# Requirements Document

## Introduction

Cette fonctionnalité permet aux utilisateurs de demander la suppression de leurs données personnelles collectées par l'application mobile. Elle répond aux exigences du Google Play Store concernant la sécurité des données et le droit à l'effacement (RGPD). La page sera hébergée sur Netlify à l'URL : https://politique-confidentialite-coecept.netlify.app

## Glossaire

- **Système** : La page web de demande de suppression de données
- **Utilisateur** : Toute personne ayant créé un compte dans l'application mobile
- **Données de compte** : Informations collectées lors de la création du compte (nom, email, identifiants)
- **Données de géolocalisation** : Données de position géographique collectées par l'application
- **Demande de suppression** : Requête formelle de l'utilisateur pour effacer ses données personnelles

## Requirements

### Requirement 1

**User Story:** En tant qu'utilisateur, je veux accéder à une page de demande de suppression de données, afin de pouvoir exercer mon droit à l'effacement de mes informations personnelles.

#### Acceptance Criteria

1. WHEN un utilisateur visite la page de suppression THEN le Système SHALL afficher clairement le nom de l'application et du développeur
2. WHEN la page est chargée THEN le Système SHALL afficher la procédure complète de demande de suppression en étapes numérotées
3. WHEN la page est affichée THEN le Système SHALL lister les types de données pouvant être supprimées (données de compte, données de géolocalisation)
4. WHEN la page est affichée THEN le Système SHALL indiquer les délais de traitement de la demande de suppression

### Requirement 2

**User Story:** En tant qu'utilisateur, je veux soumettre une demande de suppression de mes données, afin que mes informations personnelles soient effacées des systèmes.

#### Acceptance Criteria

1. WHEN un utilisateur remplit le formulaire de demande THEN le Système SHALL collecter l'adresse email associée au compte
2. WHEN un utilisateur soumet une demande avec un email invalide THEN le Système SHALL afficher un message d'erreur et empêcher la soumission
3. WHEN un utilisateur soumet une demande valide THEN le Système SHALL envoyer une confirmation de réception par email
4. WHEN une demande est soumise avec succès THEN le Système SHALL afficher un message de confirmation à l'utilisateur

### Requirement 3

**User Story:** En tant qu'utilisateur, je veux choisir quelles données supprimer, afin de pouvoir conserver certaines informations si je le souhaite.

#### Acceptance Criteria

1. WHEN le formulaire est affiché THEN le Système SHALL proposer des options de sélection pour chaque type de données (compte, géolocalisation)
2. WHEN un utilisateur sélectionne "toutes les données" THEN le Système SHALL cocher automatiquement toutes les options de données
3. WHEN un utilisateur ne sélectionne aucune option THEN le Système SHALL empêcher la soumission et afficher un message d'erreur
4. WHEN un utilisateur sélectionne des données partielles THEN le Système SHALL indiquer clairement quelles données seront conservées

### Requirement 4

**User Story:** En tant qu'utilisateur, je veux comprendre les conséquences de la suppression de mes données, afin de prendre une décision éclairée.

#### Acceptance Criteria

1. WHEN la page est affichée THEN le Système SHALL expliquer les conséquences de la suppression des données de compte
2. WHEN la page est affichée THEN le Système SHALL expliquer les conséquences de la suppression des données de géolocalisation
3. WHEN un utilisateur est sur le point de soumettre THEN le Système SHALL demander une confirmation explicite avant l'envoi
4. WHEN la page est affichée THEN le Système SHALL indiquer si certaines données doivent être conservées pour des raisons légales et préciser la durée de conservation

### Requirement 5

**User Story:** En tant qu'utilisateur mobile, je veux accéder à la page depuis mon smartphone, afin de pouvoir faire ma demande facilement.

#### Acceptance Criteria

1. WHEN un utilisateur accède à la page depuis un appareil mobile THEN le Système SHALL afficher une interface responsive adaptée à l'écran
2. WHEN la page est chargée sur mobile THEN le Système SHALL permettre une navigation tactile fluide
3. WHEN le formulaire est affiché sur mobile THEN le Système SHALL adapter les champs de saisie pour une utilisation tactile optimale
