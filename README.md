# JUDE — Digital Creative Portfolio

Portfolio de **Jude**, Creative Designer & Frontend Developer.
Next.js 15 · TypeScript · Tailwind CSS 4 · Framer Motion · GSAP · Lenis · React Three Fiber.

## Démarrage (Windows / PowerShell)

```powershell
cd jude-portfolio
npm install
npm run dev
```

Ouvrir http://localhost:3000. Pour la production : `npm run build` puis `npm start`.

> Ce projet a été écrit sans accès réseau : `npm install` et `npm run build` n'ont pas pu être exécutés
> avant livraison. Si une erreur apparaît au premier lancement, copiez-la telle quelle pour qu'elle soit corrigée.

## Ce qu'il faut renseigner (tout est dans `src/data/`)

| Fichier | À faire |
|---|---|
| `src/data/site.ts` | portrait, CV, e-mail, WhatsApp, LinkedIn, Behance, GitHub, Instagram |
| `src/data/projects.ts` | année, rôle, image de couverture (`image`), captures (`screens`), lien (`link`) de chaque projet |
| `src/data/timeline.ts` | périodes, organisations, rôles et descriptions de la timeline |
| `src/components/sections/About.tsx` | biographie complète (bloc « À renseigner ») |

Les contenus manquants s'affichent avec une mention **« À renseigner »** : rien n'est inventé.

### Portrait
1. Déposer la photo dans `public/portrait/` (ratio 4:5, 1200 × 1500 px minimum).
2. Dans `src/data/site.ts`, changer `portrait.src` (ex. `"/portrait/portrait.jpg"`).

### CV
Déposer le PDF dans `public/cv/`, puis `cvUrl: "/cv/jude-cv.pdf"` dans `src/data/site.ts`.
Tant que `cvUrl` est vide, le bouton affiche « CV bientôt disponible ».

### Images des projets
Déposer les visuels dans `public/projects/`, puis renseigner `image` (couverture) et `screens.desktop` / `screens.mobile`
(mockups de la page détaillée). Sans image, une couverture générée différente par type de projet est affichée.

## Formulaire de contact

Validation côté client et serveur, champ piège anti-robot, délai minimum d'envoi, limitation à 5 messages / 10 min / IP.

Pour recevoir les messages par e-mail (service [Resend](https://resend.com)), copier `.env.example` en `.env.local` :

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=votre@email.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

- En développement sans clé : le message s'affiche dans le terminal et le formulaire confirme l'envoi.
- En production sans clé : le formulaire indique que l'envoi n'est pas activé (et propose l'e-mail direct si `site.email` est renseigné).
- Le limiteur est en mémoire : sur Vercel, remplacez-le par Upstash/Vercel KV pour une protection stricte.

## Déploiement

Vercel : importer le dépôt, ajouter les variables d'environnement ci-dessus, déployer.

## Architecture

```
src/
├── app/                  layout, page d'accueil, projects/[slug], api/contact, sitemap, robots, 404
├── components/
│   ├── layout/           Header, Footer, Preloader, SmoothScroll (Lenis), Cursor, ThemeToggle
│   ├── sections/         Hero, About, Expertise, Works, Journey, Contact
│   ├── animations/       Magnetic, RevealText
│   ├── 3d/               EmeraldScene (React Three Fiber, aucun fichier HDR externe)
│   └── ui/               Button, SectionHeading, ProjectCover, DeviceMockups, SocialLinks…
├── data/                 site, projets, expertise, timeline
├── hooks/  lib/
```

## Fonctionnalités

- Preloader GSAP (≈ 2,3 s, une fois par session), désactivé si « réduire les animations » est actif
- Hero asymétrique : portrait remplaçable, cristal 3D en verre émeraude réactif au pointeur, formes flottantes en parallaxe
- Smooth scroll, curseur personnalisé (souris uniquement), boutons magnétiques, cartes Expertise avec inclinaison 3D
- Filtres de projets, pages d'études de cas avec mockups ordinateur / smartphone, transitions de page
- Thèmes **Dark Emerald** (défaut) et **Light Minimal**, bouton dans l'en-tête
- Mobile : menu plein écran, scène 3D allégée, cartes verticales, effets souris désactivés
- Accessibilité : lien d'évitement, focus visible, ARIA, `prefers-reduced-motion` respecté
- SEO : métadonnées, Open Graph, JSON-LD, sitemap, robots

## Idée pour la suite

Ajouter une image Open Graph (`src/app/opengraph-image.png`, 1200 × 630) pour de beaux aperçus sur WhatsApp et LinkedIn.
