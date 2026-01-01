# Design Document - User Data Deletion

## Overview

Cette page web statique permet aux utilisateurs de l'application mobile de demander la suppression de leurs données personnelles. Elle sera hébergée sur Netlify et accessible via l'URL configurée dans le Google Play Store. La page doit être simple, claire et conforme aux exigences RGPD.

## Architecture

```mermaid
graph TB
    subgraph "Frontend (Netlify)"
        A[Page HTML/CSS/JS] --> B[Formulaire de demande]
        B --> C[Validation côté client]
    end
    
    subgraph "Backend (Optionnel)"
        D[API de traitement] --> E[Service Email]
        D --> F[Base de données demandes]
    end
    
    C -->|Soumission| D
    D -->|Confirmation| A
```

### Architecture simplifiée (recommandée)

Pour une première version, une architecture sans backend est possible :
- Page statique HTML/CSS/JS
- Formulaire avec `mailto:` ou intégration Formspree/Netlify Forms
- Validation côté client uniquement

## Components and Interfaces

### 1. Page principale (`index.html`)

Structure de la page :
- **Header** : Logo/nom de l'application, titre de la page
- **Section informative** : Procédure de suppression, types de données, délais
- **Formulaire** : Champs de saisie et options de sélection
- **Footer** : Informations légales, contact

### 2. Composants du formulaire

```typescript
interface DeletionRequest {
  email: string;
  dataTypes: {
    accountData: boolean;
    geolocationData: boolean;
  };
  deleteAll: boolean;
  confirmation: boolean;
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
```

### 3. Fonctions de validation

```typescript
// Validation de l'email
function validateEmail(email: string): boolean

// Validation de la sélection des données
function validateDataSelection(dataTypes: DataTypes): ValidationResult

// Validation complète du formulaire
function validateForm(request: DeletionRequest): ValidationResult
```

## Data Models

### DeletionRequest

| Champ | Type | Description |
|-------|------|-------------|
| email | string | Email de l'utilisateur (requis) |
| accountData | boolean | Suppression des données de compte |
| geolocationData | boolean | Suppression des données de géolocalisation |
| deleteAll | boolean | Suppression de toutes les données |
| confirmation | boolean | Confirmation explicite de l'utilisateur |
| timestamp | Date | Date de la demande |

### DataTypeInfo

| Champ | Type | Description |
|-------|------|-------------|
| id | string | Identifiant du type de données |
| label | string | Libellé affiché |
| description | string | Description des données concernées |
| consequences | string | Conséquences de la suppression |

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Email validation rejects invalid formats

*For any* string qui ne respecte pas le format email standard (absence de @, domaine invalide, caractères interdits), la fonction de validation SHALL retourner false et empêcher la soumission du formulaire.

**Validates: Requirements 2.2**

### Property 2: Empty data selection prevents submission

*For any* état du formulaire où aucune option de données n'est sélectionnée (accountData = false ET geolocationData = false ET deleteAll = false), la validation SHALL échouer et retourner un message d'erreur approprié.

**Validates: Requirements 3.3**

### Property 3: Partial selection displays retained data

*For any* sélection partielle de données (exactement une option sélectionnée parmi accountData et geolocationData), le système SHALL afficher clairement la liste des données qui seront conservées.

**Validates: Requirements 3.4**

## Error Handling

### Erreurs de validation

| Code | Message | Action |
|------|---------|--------|
| EMAIL_INVALID | "Veuillez entrer une adresse email valide" | Focus sur le champ email |
| NO_DATA_SELECTED | "Veuillez sélectionner au moins un type de données à supprimer" | Focus sur les checkboxes |
| NO_CONFIRMATION | "Veuillez confirmer votre demande de suppression" | Focus sur la checkbox de confirmation |

### Gestion des erreurs réseau

- Afficher un message d'erreur clair en cas d'échec de soumission
- Proposer de réessayer ou de contacter le support
- Conserver les données du formulaire pour éviter la ressaisie

## Testing Strategy

### Tests unitaires

Les tests unitaires couvriront :
- Validation du format email (cas valides et invalides)
- Validation de la sélection des données
- Logique de la checkbox "toutes les données"
- Affichage conditionnel des données conservées

### Tests property-based

Bibliothèque recommandée : **fast-check** (JavaScript/TypeScript)

Configuration : minimum 100 itérations par propriété

Les property-based tests implémenteront les propriétés de correction définies ci-dessus :

1. **Property 1** : Générer des chaînes aléatoires invalides et vérifier le rejet
2. **Property 2** : Générer des états de formulaire sans sélection et vérifier l'échec
3. **Property 3** : Générer des sélections partielles et vérifier l'affichage des données conservées

Chaque test sera annoté avec le format : `**Feature: user-data-deletion, Property {number}: {property_text}**`

### Tests d'intégration

- Test du flux complet de soumission
- Test de l'affichage responsive sur différentes tailles d'écran
- Test de l'accessibilité (WCAG 2.1)
