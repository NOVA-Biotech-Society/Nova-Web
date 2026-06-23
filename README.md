# Nova Web

Site web de présentation V1 du projet Nova.

## Objectif

Présenter Nova comme un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec stabilité et dignité.

La V1 est désormais recentrée sur une landing page courte, visuelle et immersive. Le site reste volontairement prudent : Nova n’est pas commercialisé pour le moment, les supports réels sont à venir et les informations publiées ne remplacent pas l’avis d’un professionnel qualifié.

## Stack

- Next.js 16 (App Router)
- React 19 / TypeScript
- Tailwind CSS v4
- Three.js (scène 3D du prototype, chargée en lazy + fallback procédural)
- next-intl (internationalisation FR / EN)
- Resend (envoi du formulaire de contact via `/api/contact`)
- Vercel Analytics (mesure d’audience sans cookie)
- Architecture modulaire, responsive mobile-first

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

## Variables d’environnement

Copier `.env.example` vers `.env.local` et renseigner :

```bash
RESEND_API_KEY=        # clé API Resend (envoi des emails du formulaire)
CONTACT_TO_EMAIL=      # adresse qui reçoit les demandes
CONTACT_FROM_EMAIL=    # expéditeur vérifié dans Resend (ex: "Nova <contact@domaine.com>")
NEXT_PUBLIC_SITE_URL=  # URL publique (canonical, sitemap, OpenGraph, hreflang)
```

Sans ces variables, le formulaire renvoie une erreur claire (503) au lieu d’envoyer un email.

## Internationalisation (FR / EN)

- Le français est servi sans préfixe (`/`, `/contact`), l’anglais sous `/en` (`/en`, `/en/contact`).
- Les locales et le préfixe sont définis dans `i18n/routing.ts` ; le routage passe par `middleware.ts`.
- Les contenus sont centralisés et bilingues dans `data/content.ts` (`siteContent.fr` / `siteContent.en`), avec `getContent(locale)`.
- Un sélecteur de langue est disponible dans l’en-tête et le menu mobile.
- Pour ajouter une langue : l’ajouter à `supportedLocales` (data/content.ts) et à `routing.locales`, puis fournir les traductions.

## Structure

```txt
app/
  [locale]/
    layout.tsx        # html/body, providers, header/footer, metadata + hreflang
    page.tsx          # landing
    contact/page.tsx
    mentions-legales/page.tsx
    confidentialite/page.tsx
    dispositif|fonctionnement|securite|ressources|a-propos/page.tsx  # fallbacks courts
  api/contact/route.ts  # envoi Resend
  opengraph-image.tsx
  sitemap.ts
  robots.ts
  globals.css

i18n/
  routing.ts          # locales + localePrefix
  request.ts          # config next-intl
  navigation.ts       # Link / useRouter localisés
  href.ts             # helper de préfixe de locale
middleware.ts         # routage des locales

components/
  layout/ (Header, Footer, MobileMenu, NavigationLink, LanguageSwitcher)
  sections/
  ui/ (dont ProsthesisScene, ProsthesisSceneLazy, ProductVisual)
  forms/

data/
  navigation.ts       # getNavigationItems(locale)
  faq.ts              # getFaqItems(locale)
  content.ts          # siteContent.fr / siteContent.en, getContent(locale)

public/
  images/logo/
  models/             # déposer nova-prototype.glb ici
```

## Pages

Chaque route existe en français (`/…`) et en anglais (`/en/…`).

- `/` : expérience principale avec hero (scène 3D), problème, solution sticky, fonctionnement, sécurité, prototype et CTA final
- `/contact` : formulaire complet relié à Resend via `/api/contact`
- `/mentions-legales`, `/confidentialite` : pages légales (brouillons à faire relire)
- `/dispositif`, `/fonctionnement`, `/securite`, `/ressources`, `/a-propos` : fallbacks courts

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
