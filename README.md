# React + Jest + Cypress (demo e-commerce mini)

Un mini-projet React (Vite) qui fonctionne **vraiment** avec :
- **Jest** + **React Testing Library** (unit + component tests)
- **Cypress** (E2E) avec `cy.intercept()`
- Scripts npm prêts à utiliser

## Prérequis
- Node.js 18+ (idéalement 18/20)
- npm (ou pnpm/yarn si tu veux, mais les scripts sont en npm)

## Installation
```bash
npm install
```

## Lancer l'app
```bash
npm run dev
```
Puis ouvre: http://localhost:5173

## Tests Jest
```bash
npm test
npm run test:watch
npm run test:cov
```

## Cypress (E2E)
### Option 1 — Mode interactif
1) Démarre l’app dans un terminal :
```bash
npm run dev
```
2) Dans un autre terminal :
```bash
npm run e2e:open
```

### Option 2 — Exécution complète automatique (CI-friendly)
Cette commande démarre Vite, attend l’URL, lance Cypress, puis arrête le serveur.
```bash
npm run e2e:run
```

## Tout lancer (coverage + e2e)
```bash
npm run test:all
```

## Notes
- L’app appelle `/api/products` et `/api/checkout`, mais **il n’y a pas de backend** :
  - En dev normal, l’app a un *fallback* (produits de démo) si l’API n’existe pas.
  - En Cypress, on **mock** l’API avec `cy.intercept()` → tests stables.
