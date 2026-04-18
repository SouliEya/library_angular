# Library Angular - Gestion de Bibliothèque

Application Angular de gestion de bibliothèque développée dans le cadre d'un projet de classe.

## Technologies utilisées

- **Angular 19.2.0** (architecture NgModule)
- **TypeScript 5.7**
- **Bootstrap 5.3** (CDN)
- **Bootstrap Icons**
- **json-server** (API REST mock)
- **RxJS 7.8**

## Concepts Angular illustrés

| Concept | Fichier(s) |
|---|---|
| **NgModule** | `app.module.ts`, `admin.module.ts` |
| **Routing & Lazy Loading** | `app-routing.module.ts`, `admin-routing.module.ts` |
| **Services & HttpClient** | `services/book.service.ts` |
| **Reactive Forms + Validation** | `add-book/`, `update-book/` |
| **Pipes personnalisés** | `truncate.pipe.ts`, `category-badge.pipe.ts` |
| **Directives personnalisées** | `hover.directive.ts`, `highlight.directive.ts` |
| **Pipes natifs** | `titlecase`, `currency`, `date`, `number` |
| **Directives structurelles** | `@if`, `@for`, `*ngIf`, `*ngFor` |
| **ngClass / ngStyle** | `list-books.component.html` |
| **Communication parent→enfant** | via routing et services |

## Installation et lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer l'API mock (json-server sur le port 3000)
npm run api

# 3. Dans un autre terminal, lancer l'application Angular
npm start

# OU lancer les deux en même temps
npm run start:all
```

## Accès

- **Application** : http://localhost:4200
- **API REST** : http://localhost:3000/books

## Structure du projet

```
src/app/
├── admin/                  # Module lazy-loaded (administration + stats)
│   ├── stats/              # Composant statistiques
│   ├── admin.module.ts
│   ├── admin-routing.module.ts
│   └── admin.component.*
├── add-book/               # Formulaire d'ajout (Reactive Forms)
├── book-details/           # Détails d'un livre
├── list-books/             # Liste avec recherche, filtrage
├── update-book/            # Formulaire de modification
├── services/
│   └── book.service.ts     # Service CRUD HttpClient
├── truncate.pipe.ts        # Pipe personnalisé : tronquer du texte
├── category-badge.pipe.ts  # Pipe personnalisé : badge de catégorie
├── hover.directive.ts      # Directive : effet au survol
├── highlight.directive.ts  # Directive : surligner du texte
├── app.module.ts           # Module principal
├── app-routing.module.ts   # Configuration des routes
└── app.component.*         # Composant racine avec navbar
```
