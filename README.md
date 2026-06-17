# Nova Web

Site web de présentation V1 du projet Nova.

## Objectif

Présenter Nova comme un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec stabilité et dignité.

La V1 est désormais recentrée sur une landing page courte, visuelle et immersive. Le site reste volontairement prudent : Nova n’est pas commercialisé pour le moment, les supports réels sont à venir et les informations publiées ne remplacent pas l’avis d’un professionnel qualifié.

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
  images/logo/
  images/prototype/
  images/team/
  documents/
```

## Pages

- `/` : expérience principale avec hero, problème, solution sticky, fonctionnement, sécurité, prototype et CTA final
- `/contact` : formulaire complet, simulé pour la V1
- `/dispositif`, `/fonctionnement`, `/securite`, `/ressources`, `/a-propos` : routes conservées comme fallbacks courts

## État V1

- Site en français uniquement
- Page principale allégée en expérience produit immersive
- Navigation principale recentrée sur les ancres de la homepage
- Anciennes pages éditoriales simplifiées pour éviter la fragmentation
- Logo et favicon intégrés
- `ProductVisual` utilisé comme placeholder tant que les visuels réels du prototype ne sont pas fournis
- Animations légères au scroll via CSS et `IntersectionObserver`
- Formulaire de contact simulé côté client, sans appel backend
- Aucun email officiel inventé
- Documents, vidéos et visuels prototype réels non disponibles

## Règles de vocabulaire

- Site en français uniquement pour la V1
- Utiliser “dispositif d’assistance au mouvement”, “prototype”, “accompagnement”, “confort”, “stabilité”, “dignité”, “confiance”
- Ne pas utiliser le mot interdit défini dans `NOVA_IMPLEMENTATION_PLAN.md`
- Ne pas faire de promesse médicale
- Ne pas formuler d’allégation de santé ou de résultat généralisable
- Présenter clairement les limites actuelles du prototype

## Prochaines étapes

- Ajouter les visuels réels du prototype
- Ajouter une brochure et une fiche d’information quand elles seront disponibles
- Connecter le formulaire à un canal de contact réel
- Faire une revue visuelle mobile/desktop avec les futurs assets
- Préparer la V2 français / anglais
- Ajouter les mentions légales et la politique de confidentialité finales
- Prévoir une revue juridique des formulations liées à la santé
