# Nova Web

Base initiale du site web Nova.

## Objectif

Présenter Nova comme un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec confort, stabilité et dignité.

## Stack

- Next.js
- App Router
- TypeScript
- Tailwind CSS
- Architecture modulaire
- Responsive mobile-first

## Installation

```bash
npm install
```

## Commandes

```bash
npm run dev
npm run build
npm run lint
```

## Structure

```txt
app/
  layout.tsx
  page.tsx
  dispositif/page.tsx
  fonctionnement/page.tsx
  securite/page.tsx
  ressources/page.tsx
  a-propos/page.tsx
  contact/page.tsx

components/
  layout/
  sections/
  ui/
  forms/

data/
  navigation.ts
  faq.ts
  specs.ts
  content.ts

public/
  images/
  documents/
```

## Pages

- `/`
- `/dispositif`
- `/fonctionnement`
- `/securite`
- `/ressources`
- `/a-propos`
- `/contact`

## Règles de vocabulaire

- Site en français uniquement pour la V1
- Utiliser “dispositif d’assistance au mouvement”, “prototype”, “accompagnement”, “confort”, “stabilité”, “dignité”, “confiance”
- Ne pas utiliser le mot interdit défini dans `NOVA_IMPLEMENTATION_PLAN.md`
- Ne pas faire de promesse médicale
- Ne pas formuler d’allégation thérapeutique ou de validation clinique

## Prochaines étapes

- Ajouter le logo officiel Nova
- Ajouter les couleurs exactes du logo
- Ajouter les visuels réels du prototype
- Connecter le formulaire à un canal de contact réel
- Préparer la V2 français / anglais
