# NOVA — Plan de réalisation du site web

## 1. Rôle de ce document

Ce document est la source de vérité du projet web Nova.

Avant chaque tâche, Codex doit :
1. Lire ce fichier.
2. Comprendre l’objectif global du site.
3. Vérifier les contraintes de vocabulaire, de design et de structure.
4. Réaliser uniquement la tâche demandée.
5. Mettre à jour ce fichier après chaque changement significatif.

Après chaque tâche, Codex doit mettre à jour :
- l’état d’avancement ;
- les fichiers modifiés ;
- les décisions prises ;
- les prochaines tâches ;
- les points à clarifier si nécessaire.

---

## 2. Présentation du projet Nova

Nova est une startup étudiante qui développe un prototype de dispositif d’assistance au mouvement.

L’objectif est d’aider les musulmans ayant des difficultés au niveau des genoux à accomplir certains mouvements de la prière avec plus de confort, de stabilité, de confiance et de dignité.

Le site web doit présenter :
- la mission de Nova ;
- le prototype ;
- le fonctionnement général ;
- l’état actuel du projet ;
- les limites actuelles ;
- les informations de sécurité ;
- les ressources disponibles ;
- un moyen simple de contacter l’équipe.

Le site doit être suffisamment sérieux et crédible pour être montré à :
- des partenaires ;
- des mentors ;
- des incubateurs ;
- des investisseurs ;
- des utilisateurs potentiels.

---

## 3. Contraintes importantes de vocabulaire

### 3.1 Mots à éviter

Ne jamais utiliser le mot interdit fourni dans la consigne initiale.

Dans ce document, l’expression “mot interdit” est utilisée pour éviter les faux positifs lors des scans de conformité.

Ne pas présenter Nova comme :
- un produit avec statut réglementaire final ;
- un dispositif dont le cadre d’usage est finalisé ;
- une solution de santé ;
- une réponse à visée médicale ;
- une solution avec bénéfice de santé garanti ;
- une solution dont l’efficacité serait déjà démontrée.

### 3.2 Formulations recommandées

Utiliser plutôt :

- dispositif d’assistance au mouvement ;
- prototype d’assistance au mouvement ;
- solution d’accompagnement des mouvements de la prière ;
- assistance à la descente ;
- assistance à la position assise ;
- assistance à la remontée ;
- confort ;
- stabilité ;
- dignité ;
- confiance ;
- prototype en développement.

### 3.3 Phrase de prudence obligatoire

Cette phrase doit apparaître sur la page Sécurité et peut aussi apparaître dans la FAQ :

> Nova est actuellement un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l’accompagnement d’un professionnel de santé.

---

## 4. Langues

### V1

La V1 du site est uniquement en français.

### V2

La V2 devra être en français et en anglais.

Même si la V1 est uniquement en français, l’architecture du projet doit être pensée pour pouvoir ajouter l’anglais plus tard sans devoir tout refaire.

---

## 5. Direction visuelle

Le site doit avoir un style :

- clair ;
- médical ;
- rassurant ;
- professionnel ;
- humain ;
- moderne ;
- premium ;
- accessible.

Le site doit utiliser les couleurs du logo Nova.

Si les couleurs exactes du logo ne sont pas encore disponibles dans le repo, utiliser temporairement des couleurs sobres et facilement remplaçables dans la configuration Tailwind.

### Inspiration structurelle

Le site peut s’inspirer de la structure du site Pyka Pelican 2 :

- hero fort ;
- grandes sections visuelles ;
- storytelling produit ;
- bénéfices clairs ;
- fonctionnement expliqué simplement ;
- section sécurité ;
- FAQ ;
- CTA final.

Attention : il ne faut pas copier le style sombre ou industriel. Nova doit avoir une identité plus claire, médicale et humaine.

---

## 6. CTA principal

Le CTA principal du site est :

> Nous contacter

CTA secondaires possibles :

- Découvrir le dispositif
- Comprendre le fonctionnement
- Voir l’état du prototype
- Poser une question

---

## 7. Stack technique

Stack obligatoire :

- Next.js
- App Router
- TypeScript
- Tailwind CSS
- Composants modulaires
- Responsive mobile-first
- Pas de backend complexe pour la V1

Le formulaire de contact peut être simulé en V1, mais il doit être conçu pour être branché plus tard à :
- une API route ;
- un service email ;
- un CRM ;
- Formspree ;
- Resend ;
- HubSpot ;
- autre outil équivalent.

---

## 8. Structure recommandée du projet

```txt
app/
  layout.tsx
  page.tsx
  dispositif/
    page.tsx
  fonctionnement/
    page.tsx
  securite/
    page.tsx
  ressources/
    page.tsx
  a-propos/
    page.tsx
  contact/
    page.tsx

components/
  layout/
    Header.tsx
    Footer.tsx
    MobileMenu.tsx
  sections/
    HeroSection.tsx
    ProblemSection.tsx
    SolutionSection.tsx
    BenefitsSection.tsx
    PrototypeSection.tsx
    SafetyPreviewSection.tsx
    FAQPreviewSection.tsx
    CTASection.tsx
  ui/
    Button.tsx
    Container.tsx
    Section.tsx
    Card.tsx
    Badge.tsx
    FeatureCard.tsx
    PageHeader.tsx
    SpecTable.tsx
    FAQItem.tsx
  forms/
    ContactForm.tsx

data/
  navigation.ts
  faq.ts
  specs.ts
  content.ts

public/
  images/
    logo/
    prototype/
    team/
  documents/

styles/
```

---

## 9. Pages à créer

### 9.1 Accueil

Route :

```txt
/
```

Sections dans l’ordre :

1. Hero section
2. Section problème
3. Section solution
4. Section mouvements accompagnés
5. Section bénéfices
6. Section prototype
7. Section sécurité et confiance
8. Section ressources
9. FAQ courte
10. CTA final

Hero recommandé :

```txt
Titre :
Nova accompagne les mouvements de la prière avec confort, stabilité et dignité.

Sous-titre :
Un prototype de dispositif d’assistance au mouvement pensé pour aider la descente, la position assise et la remontée lors de la prière.

CTA principal :
Nous contacter

CTA secondaire :
Découvrir le dispositif
```

Section problème :

```txt
Pour certaines personnes, les mouvements de la prière peuvent devenir difficiles à cause d’une gêne, d’une faiblesse ou d’une limitation au niveau des genoux. La descente, la position assise, la prosternation ou la remontée peuvent demander un effort important.

Nova est né pour explorer une solution d’assistance douce, respectueuse et pensée autour de ces mouvements.
```

Section solution :

```txt
Nova développe un prototype de dispositif externe d’assistance au mouvement. Son objectif est d’accompagner certains gestes de la prière en apportant plus de stabilité, de confort et de confiance à l’utilisateur.
```

Cartes à prévoir :

- Assistance au mouvement
- Confort et stabilité
- Respect de la pratique
- Prototype en développement

---

### 9.2 Page Le dispositif

Route recommandée :

```txt
/dispositif
```

Nom affiché :

```txt
Le dispositif
```

Sections :

1. Hero produit
2. Présentation générale
3. Objectif du prototype
4. Composants principaux
5. Confort et ajustement
6. Spécifications provisoires
7. État actuel du prototype
8. Limites actuelles
9. CTA contact

Composants à présenter :

- Structure externe d’assistance
- Zone d’accompagnement du genou
- Système d’ajustement
- Support ou coussin de confort
- Mécanisme d’assistance à la descente et à la remontée
- Éléments de contrôle ou de détection uniquement si confirmés plus tard

---

### 9.3 Page Fonctionnement

Route recommandée :

```txt
/fonctionnement
```

Sections :

1. Hero explicatif
2. Principe général
3. Les mouvements accompagnés
4. Séquence d’utilisation
5. Schéma simplifié
6. Ce que Nova ne fait pas
7. CTA contact

Schéma textuel :

```txt
Intention de mouvement → Accompagnement mécanique → Stabilisation → Transition plus contrôlée
```

Étapes :

1. L’utilisateur se prépare au mouvement.
2. Le dispositif accompagne progressivement la descente.
3. Il aide à maintenir une posture plus stable.
4. Il accompagne la remontée.

Texte important :

```txt
Nova ne remplace pas le mouvement de l’utilisateur. Le prototype vise à accompagner le mouvement afin de réduire l’effort ressenti et d’améliorer la confiance pendant certaines transitions.
```

---

### 9.4 Page Sécurité

Route recommandée :

```txt
/securite
```

Sections :

1. Sécurité d’abord
2. Prototype en développement
3. Tests et validations à prévoir
4. Limites actuelles
5. Transparence
6. Avertissement important
7. CTA contact

Texte obligatoire :

```txt
Nova est actuellement un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l’accompagnement d’un professionnel de santé.
```

Ne pas affirmer :

- statut réglementaire final ;
- démonstration d’efficacité finalisée ;
- preuve d’usage établie ;
- compatibilité universelle.

---

### 9.5 Page Ressources

Route recommandée :

```txt
/ressources
```

Sections :

1. Documents Nova
2. Brochure
3. Fiche technique
4. Images ou visuels du prototype
5. Vidéos de démonstration
6. Presse ou présentation
7. CTA contact

Placeholders acceptés en V1 :

- Brochure bientôt disponible
- Fiche technique bientôt disponible
- Vidéo de démonstration bientôt disponible

Prévoir :

```txt
public/documents/
public/images/
```

---

### 9.6 Page À propos

Route recommandée :

```txt
/a-propos
```

Sections :

1. Mission
2. Pourquoi Nova existe
3. Startup étudiante
4. Valeurs
5. Équipe
6. Vision
7. CTA contact

Valeurs :

- Dignité
- Accessibilité
- Respect
- Innovation utile
- Sécurité
- Confiance

Texte recommandé :

```txt
Nova est une startup étudiante née d’un objectif simple : utiliser l’ingénierie pour répondre à un besoin humain, concret et profondément lié à la dignité dans la pratique quotidienne de la prière.
```

---

### 9.7 Page Contact

Route recommandée :

```txt
/contact
```

Formulaire :

- Nom
- Email
- Ville / pays
- Profil :
  - Utilisateur potentiel
  - Proche / aidant
  - Professionnel
  - Partenaire
  - Autre
- Message
- Case de consentement
- Bouton : Envoyer ma demande

Le formulaire peut être simulé en V1.

Afficher un message de succès après soumission.

Texte de consentement :

```txt
J’accepte que Nova utilise les informations transmises pour répondre à ma demande.
```

---

## 10. Données structurées à créer

### 10.1 data/specs.ts

Créer un fichier :

```txt
data/specs.ts
```

Contenu initial :

```ts
export const productSpecs = [
  {
    label: "Type de solution",
    value: "Prototype de dispositif externe d’assistance au mouvement",
  },
  {
    label: "Usage visé",
    value: "Accompagnement de certains mouvements de la prière",
  },
  {
    label: "Mouvements concernés",
    value: "Descente, position assise, transition et remontée",
  },
  {
    label: "Statut",
    value: "Prototype en développement",
  },
  {
    label: "Disponibilité",
    value: "Non commercialisé pour le moment",
  },
];
```

---

### 10.2 data/faq.ts

Créer un fichier :

```txt
data/faq.ts
```

Questions à inclure :

1. À qui s’adresse Nova ?
2. Nova est-il déjà disponible ?
3. Nova est-il un dispositif médical ?
4. Est-ce que Nova remplace un avis médical ?
5. Quels mouvements le prototype cherche-t-il à accompagner ?
6. Peut-on utiliser Nova à la maison ou à la mosquée ?
7. Comment contacter l’équipe ?
8. Le produit est-il commercialisé ?
9. Peut-on voir une démonstration ?

Réponse importante pour la question médicale :

```txt
Nova est actuellement présenté comme un prototype d’assistance au mouvement. Son cadre d’usage reste à définir et il ne remplace pas l’avis d’un professionnel de santé.
```

---

### 10.3 data/navigation.ts

Créer un fichier :

```txt
data/navigation.ts
```

Navigation principale :

- Accueil
- Le dispositif
- Fonctionnement
- Sécurité
- Ressources
- À propos
- Contact

CTA :

- Nous contacter

---

## 11. SEO

Ajouter les métadonnées SEO pour chaque page.

### Accueil

Title :

```txt
Nova — Assistance au mouvement pour la prière
```

Description :

```txt
Nova développe un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec confort, stabilité et dignité.
```

### Pages internes

Titres :

- Le dispositif — Nova
- Fonctionnement — Nova
- Sécurité — Nova
- Ressources — Nova
- À propos — Nova
- Contact — Nova

L’architecture doit permettre une V2 multilingue français / anglais.

---

## 12. Accessibilité

Critères à respecter :

- navigation clavier ;
- contraste suffisant ;
- boutons avec texte clair ;
- images avec attribut alt ;
- formulaire accessible ;
- pas d’animation obligatoire ;
- respect de `prefers-reduced-motion` si des animations sont utilisées ;
- responsive mobile ;
- taille de clic confortable.

---

## 13. Performance

Objectifs Lighthouse :

- Performance : 85+
- Accessibilité : 90+
- Best Practices : 90+
- SEO : 90+

Bonnes pratiques :

- utiliser `next/image` pour les images ;
- éviter les librairies inutiles ;
- garder les composants légers ;
- lazy loading si nécessaire ;
- ne pas charger de grosses images non optimisées.

---

## 14. Assets à intégrer

Le projet pourra contenir :

- logo officiel Nova ;
- couleurs exactes du logo ;
- images ou renders du prototype ;
- images de l’équipe ;
- brochure ;
- fiche technique ;
- pitch deck ;
- vidéo de démonstration.

Emplacements recommandés :

```txt
public/images/logo/
public/images/prototype/
public/images/team/
public/documents/
```

Si les assets réels ne sont pas encore disponibles, utiliser des placeholders propres sans casser le layout.

---

## 15. README à créer

Créer un fichier :

```txt
README.md
```

Le README doit contenir :

- nom du projet ;
- objectif du site ;
- stack technique ;
- installation ;
- commandes ;
- structure du projet ;
- pages disponibles ;
- choix de vocabulaire ;
- prochaines étapes.

Commandes à documenter :

```bash
npm install
npm run dev
npm run build
npm run lint
```

---

## 16. TODO à créer

Créer un fichier :

```txt
TODO.md
```

Inclure :

- Ajouter logo officiel Nova
- Ajouter couleurs exactes du logo dans Tailwind
- Ajouter images réelles du prototype
- Ajouter vidéo de démonstration
- Ajouter brochure PDF
- Ajouter fiche technique
- Brancher formulaire à un email ou CRM
- Ajouter version anglaise V2
- Ajouter politique de confidentialité finale
- Ajouter mentions légales
- Ajouter analytics privacy-friendly
- Faire audit accessibilité
- Faire revue juridique des formulations liées à la santé

---

## 17. Journal d’avancement

Codex doit mettre cette section à jour après chaque tâche terminée.

### État global

- [x] Projet initialisé
- [x] Tailwind configuré
- [x] Layout global créé
- [x] Header créé
- [x] Footer créé
- [x] Composants UI créés
- [x] Page Accueil créée
- [x] Page Le dispositif créée
- [x] Page Le dispositif améliorée en page produit premium
- [x] Page Fonctionnement créée
- [x] Page Fonctionnement améliorée en page explicative premium
- [x] Page Fonctionnement retravaillée v2 premium (timeline, schéma flow, transparence renforcée)
- [x] Page Sécurité créée
- [x] Page Sécurité améliorée en page de confiance premium
- [x] Page Ressources créée
- [x] Page Ressources réparée et améliorée en page premium
- [x] Page À propos créée
- [x] Page À propos améliorée en page premium
- [x] Page Contact créée
- [x] Page Contact améliorée en page premium
- [x] FAQ créée
- [x] Specs créées
- [x] SEO ajouté
- [x] Accessibilité vérifiée
- [x] README créé
- [x] TODO créé
- [x] Audit final global V1 effectué
- [x] Refonte landing page allégée effectuée
- [x] Anciennes pages visibles simplifiées en fallbacks courts
- [x] Navigation recentrée sur les ancres de la page principale

### Dernières modifications

| Date | Tâche | Fichiers modifiés | Notes |
|---|---|---|---|
| 2026-06-23 | Upgrade majeur : scène 3D, production-ready, i18n FR/EN | `components/ui/ProsthesisScene.tsx`, `components/ui/ProsthesisSceneLazy.tsx`, `components/ui/ProductVisual.tsx`, `components/sections/HeroSection.tsx`, `components/sections/StickyProductStory.tsx`, `app/api/contact/route.ts`, `components/forms/ContactForm.tsx`, `app/[locale]/**`, `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `i18n/**`, `middleware.ts`, `next.config.ts`, `data/content.ts`, `data/navigation.ts`, `data/faq.ts`, `.env.example` | **Phase 1** : scène Three.js intégrée au hero (desktop) et à la section solution, lazy-load + code-splitting (`three` hors bundle principal), pause hors écran, support GLB (`public/models/nova-prototype.glb`) avec fallback procédural. **Phase 2** : formulaire relié à Resend via `/api/contact` (validation serveur, honeypot, rate-limit, 503 si non configuré), pages `mentions-legales` et `confidentialite`, Vercel Analytics, OpenGraph + image OG générée + sitemap + robots. **Phase 3** : i18n FR/EN avec next-intl (`/` = fr, `/en` = en), restructuration sous `app/[locale]`, contenus bilingues dans `data/content.ts`, sélecteur de langue, hreflang. Suppression des clés mortes `dispositif/fonctionnement/securite/ressources/aPropos` de `content.ts`. `npm run lint` OK, `npm run build` OK (toutes routes /fr et /en générées), vérification navigateur /fr et /en OK, switch de langue OK, API contact testée (200/422/429/503). |
| 2026-06-15 | Ajout de variations couleur par section et par route | `app/globals.css`, `components/sections/`, `app/contact/page.tsx`, `app/dispositif/page.tsx`, `app/fonctionnement/page.tsx`, `app/securite/page.tsx`, `app/ressources/page.tsx`, `app/a-propos/page.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Bandes colorées très douces ajoutées entre les sections de la homepage et thèmes distincts pour les routes fallback : bleu/cyan, vert, ambre, lavande et rose clair. |
| 2026-06-15 | Refonte landing page immersive et allégée | `app/page.tsx`, `app/contact/page.tsx`, `app/dispositif/page.tsx`, `app/fonctionnement/page.tsx`, `app/securite/page.tsx`, `app/ressources/page.tsx`, `app/a-propos/page.tsx`, `components/sections/`, `components/ui/`, `components/layout/`, `app/globals.css`, `data/content.ts`, `data/navigation.ts`, `README.md`, `TODO.md`, `NOVA_IMPLEMENTATION_PLAN.md` | Accueil recentré sur hero, problème court, solution sticky, 3 transitions, prudence, timeline prototype et CTA final. Navigation par ancres, anciennes pages gardées en fallbacks courts, contact allégé, animations `ScrollReveal` ajoutées. `npm run lint` OK, `npm run build` OK, vérification navigateur desktop/mobile OK. |
| 2026-04-27 | Création de la base V1 du site Nova | `app/`, `components/`, `data/`, `public/`, `package.json`, `next.config.ts`, `README.md`, `TODO.md`, `NOVA_IMPLEMENTATION_PLAN.md` | Bootstrap Next.js App Router + Tailwind, pages V1 en français, navigation responsive, formulaire simulé, lint OK, build OK |
| 2026-04-27 | Intégration du logo Nova et correction du header | `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/sections/HeroSection.tsx`, `public/images/logo/`, `NOVA_IMPLEMENTATION_PLAN.md`, `TODO.md` | Logo ajouté aux emplacements principaux, navigation desktop alignée, lint OK, build OK |
| 2026-04-27 | Nettoyage du logo sans fond | `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/sections/HeroSection.tsx`, `public/images/logo/nova-logo-noir-transparent.png`, `NOVA_IMPLEMENTATION_PLAN.md` | Création d’un PNG RGBA réellement transparent pour supprimer le damier visible autour du logo |
| 2026-04-27 | Ajout du logo dans l’onglet navigateur | `app/layout.tsx`, `app/icon.png`, `app/favicon.ico`, `public/images/logo/nova-favicon.png`, `NOVA_IMPLEMENTATION_PLAN.md` | Icône d’onglet créée à partir de l’emblème Nova, déclarée dans les métadonnées et remplacement de l’icône Next par défaut |
| 2026-04-27 | Revue de conformité de la base initiale | `README.md`, `TODO.md`, `app/favicon.ico`, `NOVA_IMPLEMENTATION_PLAN.md` | Structure, pages, TODO, favicon, vocabulaire, lint et build revérifiés après reprise de la tâche initiale |
| 2026-04-27 | Transformation premium de la page d’accueil | `components/sections/`, `components/ui/FeatureCard.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Hero renforcé, storytelling accueil retravaillé, blocs bénéfices/prototype/sécurité clarifiés, rendu navigateur vérifié, lint OK, build OK |
| 2026-05-03 | Amélioration premium de la page Le dispositif | `app/dispositif/page.tsx`, `components/ui/ProductVisual.tsx`, `components/sections/CTASection.tsx`, `components/ui/Button.tsx`, `app/globals.css`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Page produit structurée en 10 sections, placeholder visuel premium faute d’image prototype réelle, palette harmonisée avec le logo, lint OK, build OK, route `/dispositif` HTTP 200 |
| 2026-05-03 | Amélioration premium de la page Fonctionnement | `app/fonctionnement/page.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Page explicative structurée en 8 sections, hero avec `ProductVisual`, timeline pédagogique, schéma simplifié, limites transparentes, liens vérifiés, lint OK, build OK |
| 2026-05-26 | Refonte premium v2 de la page Fonctionnement | `app/fonctionnement/page.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | 8 sections premium : hero explicatif, principe général, timeline horizontale desktop / verticale mobile, schéma flow responsive, transitions ciblées avec numéros, section transparence avec icônes X, prototype en évolution avec lien sécurité, CTA final. Aucun mot interdit, aucune promesse médicale. Lint OK, build OK |
| 2026-05-26 | Refonte premium de la page Sécurité | `app/securite/page.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | 8 sections premium : hero avec ProductVisual, approche de sécurité (3 cartes), prototype en développement (carte sombre + icônes info), tests progressifs (6 cartes clipboard), limites actuelles (5 cartes warning), avertissement important (carte shield gradient), transparence et prochaines étapes (4 phases + lien ressources), CTA final. Aucun mot interdit, aucune promesse médicale, aucune certification inventée. Lint OK, build OK |
| 2026-05-26 | Réparation et refonte premium de la page Ressources | `app/ressources/page.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Page `/ressources` reconstruite en 6 sections : hero premium avec `ProductVisual`, documents avec badges + boutons désactivés, visuels en placeholders premium, ressources partenaires, FAQ courte et CTA final propre. Aucun lien mort vers un fichier absent, aucun mot interdit, aucune promesse médicale. `npm run lint` OK, `npm run build` OK, route `/ressources` générée avec succès |
| 2026-05-26 | Refonte premium de la page À propos | `app/a-propos/page.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Page `/a-propos` reconstruite en 8 sections : hero avec `ProductVisual`, mission (3 cartes), origine narrative (bloc premium + 3 points clés), démarche étudiante (timeline responsive), valeurs (6 cartes), équipe générique sans noms inventés, vision avec lien ressources, CTA final. `npm run lint` OK, `npm run build` OK, route `/a-propos` générée avec succès |
| 2026-05-26 | Refonte premium de la page Contact | `app/contact/page.tsx`, `components/forms/ContactForm.tsx`, `components/layout/Footer.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Page `/contact` reconstruite en 6 sections : hero avec `ProductVisual`, formulaire accessible avec validation client, types de demandes, informations de contact, étapes après envoi, rappel final. Formulaire simulé V1 sans backend, adresse officielle affichée “À confirmer”, aucun email inventé. `npm run lint` OK, `npm run build` OK, route `/contact` générée avec succès |
| 2026-05-28 | Audit final global V1 avant présentation | `app/page.tsx`, `app/contact/page.tsx`, `components/forms/ContactForm.tsx`, `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/layout/MobileMenu.tsx`, `components/sections/SafetyPreviewSection.tsx`, `components/ui/FAQItem.tsx`, `data/content.ts`, `data/faq.ts`, `README.md`, `TODO.md`, `NOVA_IMPLEMENTATION_PLAN.md` | Audit structure, navigation, vocabulaire, claims, UI, accessibilité, SEO, formulaire, assets et documentation. Suppression de deux duplicata obsolètes `page 2.tsx` / `ContactForm 2.tsx`. `npm run lint` OK, `npm run build` OK, routes principales HTTP 200 sur serveur local port 3001. |
| 2026-05-28 | Ajustement compact du hero d’accueil | `components/sections/HeroSection.tsx`, `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Titre principal raccourci et taille desktop réduite pour un rendu plus compact. `npm run lint` OK, vérification navigateur sur `/` OK. |
| 2026-05-28 | Correction des cartes composants sur `/dispositif` | `app/dispositif/page.tsx`, `components/ui/FeatureCard.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Grille composants moins étroite sur desktop et titres de cartes sécurisés contre les débordements. `npm run lint` OK, vérification navigateur sur `/dispositif` OK. |
| 2026-05-28 | Reformulation de la note composants sur `/dispositif` | `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Note sous les composants reformulée avec un ton plus fluide et plus premium. |
| 2026-05-28 | Ajustement du titre prototype sur l’accueil | `data/content.ts`, `NOVA_IMPLEMENTATION_PLAN.md` | Titre de section remplacé par “Un prototype encore en développement” pour un ton plus direct. |
| 2026-05-28 | Reformulation d’un point sécurité sur l’accueil | `components/sections/SafetyPreviewSection.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Phrase de prudence remplacée par une formulation plus naturelle sur le cadre d’usage en construction. |
| 2026-05-28 | Reformulation du second point sécurité sur l’accueil | `components/sections/SafetyPreviewSection.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Phrase remplacée par une formulation plus simple sur l’état du projet et sa progression. |
| 2026-05-28 | Reformulation du troisième point sécurité sur l’accueil | `components/sections/SafetyPreviewSection.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Phrase remplacée par une formulation plus sobre sur le ton et les échanges avec les personnes intéressées. |
| 2026-05-28 | Animation des réponses FAQ | `components/ui/FAQItem.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Ajout d’une ouverture/fermeture animée des réponses FAQ avec transition de hauteur, fondu et icône plus rotative. |
| 2026-05-28 | Recomposition du CTA final global | `components/sections/CTASection.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Le CTA final passe d’une grande carte flottante à une bande pleine largeur plus compacte avec texte et boutons alignés. |
| 2026-05-28 | Ajout d’interactions au scroll | `app/layout.tsx`, `app/globals.css`, `components/layout/Header.tsx`, `components/ui/Card.tsx`, `components/ui/ScrollInteractions.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Barre de progression, header compact au scroll, apparitions douces des sections/cartes avec respect de `prefers-reduced-motion`. `npm run lint` OK, `npm run build` OK, vérification navigateur sur `/` OK. |
| 2026-05-29 | Navigation active vers le haut de page | `components/layout/Header.tsx`, `components/layout/MobileMenu.tsx`, `components/layout/NavigationLink.tsx`, `NOVA_IMPLEMENTATION_PLAN.md` | Les liens de navigation ciblent aussi `#contenu-principal` et, sur la page active, remontent en haut dès l’appui souris/tactile ou au clic clavier avec un scroll doux puis un recalage final exact. |

### Décisions prises

| Date | Décision | Raison |
|---|---|---|
| 2026-06-15 | Différencier les sections et fallbacks avec des fonds colorés sobres | Créer plus de rythme visuel entre les pages sans introduire de visuels inventés ni surcharger l’identité Nova |
| 2026-06-15 | Faire de `/` l’expérience principale du site | Réduire la longueur éditoriale et présenter Nova comme une landing page produit moderne, visuelle et rapide à comprendre |
| 2026-06-15 | Garder `/dispositif`, `/fonctionnement`, `/securite`, `/ressources` et `/a-propos` comme fallbacks courts | Éviter les erreurs de route sans maintenir des pages secondaires longues qui fragmentent l’expérience |
| 2026-06-15 | Utiliser CSS + `IntersectionObserver` pour les animations | Ajouter des reveals élégants sans dépendance lourde et en respectant `prefers-reduced-motion` |
| 2026-06-15 | Garder `ProductVisual` comme visuel provisoire | Aucun visuel réel du prototype n’est disponible ; le site reste transparent et prêt à recevoir les futurs assets |
| 2026-04-27 | Centraliser les textes et métadonnées dans `data/content.ts` | Préparer une V2 français / anglais sans refondre les pages |
| 2026-04-27 | Utiliser des tokens de couleur temporaires sobres dans `app/globals.css` | Remplacer facilement la palette dès réception des couleurs exactes du logo |
| 2026-04-27 | Utiliser une pile de polices locale et un build Webpack pour `npm run build` | Garantir un build reproductible dans l’environnement actuel sans dépendance réseau aux Google Fonts ni contrainte Turbopack |
| 2026-04-27 | Copier les logos fournis vers `public/images/logo/` avec des noms web propres | Servir les images via des chemins publics stables et éviter les espaces dans les URLs |
| 2026-04-27 | Utiliser `nova-logo-noir-transparent.png` pour l’affichage du logo | Les fichiers fournis nommés “sans fond” étaient en RGB et affichaient un damier intégré |
| 2026-04-27 | Utiliser l’emblème seul pour le favicon | Le logo complet avec le texte devient trop peu lisible dans un onglet navigateur |
| 2026-04-27 | Utiliser le logo Nova comme repère visuel majeur sur le hero d’accueil | Renforcer la présence de marque sans inventer de visuel produit avant réception des images définitives |
| 2026-05-03 | Ajuster la palette autour de `#101820`, `#2c6f8e`, `#78a7c2` et `#e2f0f6` | Se rapprocher des tons visibles du favicon Nova : noir profond, bleu médical adouci, bleu-gris clair et fond rassurant |
| 2026-05-03 | Créer un placeholder visuel produit au lieu d’inventer un render | Aucun visuel réel du prototype n’est présent dans `public/images/prototype`, donc la page reste transparente et prête à recevoir les futurs assets |
| 2026-05-03 | Réutiliser `ProductVisual` sur `/fonctionnement` | Garder une cohérence visuelle avec `/dispositif` sans créer d’image inexistante ni ajouter de détail technique non confirmé |
| 2026-05-03 | Expliquer le fonctionnement à un niveau général | Respecter l’absence de documentation technique détaillée et éviter d’inventer moteur, capteurs, IA, batterie ou électronique |
| 2026-05-26 | Ajouter une timeline premium horizontale/verticale responsive sur `/fonctionnement` | Améliorer la lisibilité du parcours en 4 étapes avec un design cohérent `/dispositif` |
| 2026-05-26 | Ajouter des icônes X visuelles dans la section transparence | Renforcer la clarté de « ce que Nova ne fait pas » avec des repères visuels explicites |
| 2026-05-26 | Séparer les vues desktop et mobile pour le schéma simplifié | Offrir une orientation horizontale sur desktop (flèches →) et verticale sur mobile (flèches ↓) pour une meilleure UX |
| 2026-05-26 | Réutiliser `ProductVisual` sur `/securite` | Cohérence visuelle avec les autres pages premium sans inventer de visuel sécurité |
| 2026-05-26 | Restructurer `data/content.ts` pour le contenu sécurité enrichi | Ajouter approach, prototypeStatus, testing, limits, warning, transparency et finalCta pour alimenter les 8 sections premium |
| 2026-05-26 | Créer une carte avertissement avec icône shield et gradient | Rendre l'avertissement médical très visible et distinct des autres sections |
| 2026-05-26 | Garder `/ressources` sans liens de téléchargement tant que `public/documents` et `public/images/prototype` sont vides | Éviter tout faux lien et afficher des placeholders transparents jusqu’à réception des supports réels |
| 2026-05-26 | Restructurer `content.ressources` autour de `visual`, `documents`, `visuals`, `partners`, `faq` et `finalCta` | Alimenter proprement la page premium `/ressources` sans duplication ni reliquat du code interrompu |
| 2026-05-26 | Conserver la clé `content.aPropos` et l’enrichir au lieu d’ajouter `content.about` | Préserver la compatibilité du code existant tout en apportant une structure premium complète |
| 2026-05-26 | Utiliser une section équipe générique sur `/a-propos` | Aucune information fiable sur les membres, rôles exacts ou profils détaillés n’est fournie à ce stade |
| 2026-05-26 | Réutiliser `ProductVisual` sur `/a-propos` | Garder la cohérence visuelle avec les autres pages premium sans inventer d’image d’équipe ou de produit |
| 2026-05-26 | Remplacer l’ancien duo `content.contact` / `content.contactPage` par une structure `content.contact` unique | Éviter les données concurrentes et préparer le futur branchement email, API ou CRM |
| 2026-05-26 | Garder le formulaire `/contact` simulé côté client | Aucun backend d’envoi n’existe en V1, donc le formulaire valide les champs puis affiche un succès local |
| 2026-05-26 | Afficher “À confirmer” comme adresse de contact | Aucune adresse officielle n’est fournie, donc le site ne doit pas inventer d’email réel |
| 2026-05-28 | Nettoyer les formulations de prudence contenant des termes sensibles même en négation | Réduire les faux positifs de scan et garder un discours plus clair avant présentation |
| 2026-05-28 | Garder les CTA “Nous contacter” vers `/contact` et renommer les ancres internes de la page Contact | Éviter une confusion entre CTA global et accès direct au formulaire |
| 2026-05-28 | Afficher le menu mobile jusqu’au breakpoint `lg` | Corriger l’absence de navigation entre les breakpoints tablette et desktop |
| 2026-05-28 | Supprimer les duplicata obsolètes avec suffixe ` 2` | Nettoyer la structure utile du projet et éviter des références à d’anciennes clés de contenu |
| 2026-05-28 | Raccourcir le H1 de la page d’accueil au lieu de refondre le hero | Répondre au besoin de compacité sans changer la structure premium de la page |
| 2026-05-28 | Passer les composants de `/dispositif` en 3 colonnes desktop puis 5 colonnes très grand écran | Éviter les cartes trop étroites et les retours à la ligne peu lisibles |
| 2026-05-28 | Centraliser les interactions de scroll dans un composant global | Ajouter du mouvement sans dupliquer du code dans chaque page et sans dépendre d’une librairie |
| 2026-05-29 | Créer un lien de navigation client dédié | Gérer proprement le clic sur la page active pour remonter en haut, tout en laissant Next.js gérer les changements de route normaux |

### Assets utilisés

| Date | Asset | Emplacement | Usage |
|---|---|---|---|
| 2026-05-03 | Logo Nova transparent | `public/images/logo/nova-logo-noir-transparent.png` | Repère visuel du placeholder produit sur `/dispositif` |
| 2026-05-03 | Favicon Nova | `public/images/logo/nova-favicon.png` | Référence visuelle pour harmoniser la palette globale |

### Composants créés ou améliorés

| Date | Composant | Statut | Notes |
|---|---|---|---|
| 2026-06-15 | `components/ui/ScrollReveal.tsx` | Création composant | Reveal au scroll avec `IntersectionObserver`, délais optionnels et respect de `prefers-reduced-motion` |
| 2026-06-15 | `components/sections/StickyProductStory.tsx` | Création composant | Section solution sticky avec `ProductVisual` et trois panneaux courts |
| 2026-06-15 | `components/sections/ShortRoutePage.tsx` | Création composant | Fallback court réutilisé par les anciennes routes secondaires |
| 2026-06-15 | `components/ui/ProductVisual.tsx` | Allègement visuel | Placeholder produit simplifié et plus sobre, sans inventer d’asset réel |
| 2026-05-26 | `app/a-propos/page.tsx` | Refonte page | Composition premium réalisée par réutilisation de `ProductVisual`, `Section`, `Card`, `Button`, `Badge`, `Container` et `CTASection` ; aucun nouveau composant partagé ajouté |
| 2026-05-26 | `components/forms/ContactForm.tsx` | Amélioration composant | Formulaire client V1 avec champ sujet, validation basique, erreurs accessibles, consentement obligatoire, succès simulé et réinitialisation des champs |
| 2026-05-26 | `app/contact/page.tsx` | Refonte page | Composition premium réalisée avec `ProductVisual`, `ContactForm`, `Section`, `Card`, `Button`, `Badge`, `Container` et `CTASection` |
| 2026-05-26 | `components/layout/Footer.tsx` | Ajustement contenu | Le footer lit l’adresse depuis `content.contact.info` et affiche “À confirmer” tant qu’aucune adresse officielle n’est fournie |
| 2026-05-28 | `components/forms/ContactForm.tsx` | Audit final | Ajout d’une validation explicite du profil, message d’erreur associé et placeholder de sélection |
| 2026-05-28 | `components/layout/MobileMenu.tsx` | Audit final | Navigation disponible jusqu’au breakpoint desktop et focus clavier renforcé |
| 2026-05-28 | `components/ui/FAQItem.tsx` | Audit final | Focus clavier visible sur les contrôles FAQ |

### Audit final global — 2026-05-28

Fichiers corrigés :

- `app/page.tsx`
- `app/contact/page.tsx`
- `components/forms/ContactForm.tsx`
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/MobileMenu.tsx`
- `components/sections/SafetyPreviewSection.tsx`
- `components/ui/FAQItem.tsx`
- `data/content.ts`
- `data/faq.ts`
- `README.md`
- `TODO.md`
- `NOVA_IMPLEMENTATION_PLAN.md`

Corrections effectuées :

- suppression des duplicata obsolètes `app/contact/page 2.tsx` et `components/forms/ContactForm 2.tsx` ;
- reformulation des réponses FAQ et textes de transparence pour éviter les formulations sensibles ;
- ajout d’une métadonnée explicite sur la page d’accueil ;
- correction du menu responsive entre tablette et desktop ;
- ajout de focus visibles sur navigation, footer et FAQ ;
- validation explicite du champ profil dans le formulaire ;
- remplacement des libellés d’ancres internes “Nous contacter” sur la page Contact par “Accéder au formulaire” ;
- mise à jour du README et du TODO.

Résultats de vérification :

- `npm run lint` : OK ;
- `npm run build` : OK ;
- serveur local `npm run start -- -p 3001` : OK, routes `/`, `/dispositif`, `/fonctionnement`, `/securite`, `/ressources`, `/a-propos`, `/contact` en HTTP 200 ;
- scan vocabulaire et claims proscrits : OK ;
- navigation : routes principales et liens internes cohérents, aucun lien de téléchargement vers un fichier absent ;
- assets : logo et favicon présents, `public/images/prototype`, `public/images/team` et `public/documents` ne contiennent que `.gitkeep`.

### Points à clarifier

- Couleurs exactes du logo Nova
- Images ou renders définitifs du prototype
- Texte final de la mission
- Statut exact du prototype
- Membres de l’équipe à afficher
- Coordonnées de contact officielles
- Adresse email officielle ou canal de contact final à intégrer sur `/contact` et dans le footer
- Présence ou non d’une brochure PDF en V1
- Domaine de production ou URL publique à utiliser plus tard pour les métadonnées définitives
- Visuels définitifs à intégrer sur la landing page d’accueil
- Visuels réels du prototype à intégrer sur la page `/dispositif`
- Visuels ou schémas réels du parcours de mouvement à intégrer sur `/fonctionnement`
- Détails mécaniques exacts du prototype à confirmer avant toute description technique plus précise
- Documents publics à intégrer sur `/ressources` : brochure Nova, fiche d’information, présentation du projet
- Médias publics à intégrer sur `/ressources` : images prototype, rendus ou maquettes, vidéo de démonstration
- Profils détaillés de l’équipe à intégrer sur `/a-propos` : noms, bios, photos et rôles réels si publication souhaitée

---

## 18. Règles de travail pour Codex

À chaque intervention, Codex doit :

1. Lire ce fichier.
2. Respecter la direction produit.
3. Respecter le vocabulaire autorisé.
4. Ne pas utiliser le mot interdit défini dans ce document.
5. Ne pas ajouter de promesses médicales.
6. Garder le site en français pour la V1.
7. Garder l’architecture prête pour une V2 français / anglais.
8. Mettre à jour ce fichier après chaque tâche.
9. Ajouter les tâches terminées dans le journal d’avancement.
10. Signaler clairement les points bloquants ou incertains.

---

## 19. Résultat attendu

À la fin, le site doit :

- être entièrement en français ;
- avoir un style clair, médical, rassurant et professionnel ;
- utiliser les couleurs du logo Nova ;
- présenter Nova comme un prototype ;
- ne jamais utiliser le mot interdit défini dans ce document ;
- avoir un CTA principal “Nous contacter” ;
- être responsive ;
- être proprement structuré ;
- être suffisamment crédible pour être montré à des partenaires, mentors, incubateurs ou investisseurs.
