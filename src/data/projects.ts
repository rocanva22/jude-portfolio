// ─────────────────────────────────────────────────────────────────────────────
//  Projets — remplacez "image" par le chemin d'un visuel (ex. "/projects/dis-cover.jpg")
//  pour afficher votre vraie capture à la place de la couverture générée.
//  Les champs laissés vides (year, role, image, link) restent "à renseigner".
// ─────────────────────────────────────────────────────────────────────────────

export const FILTERS = [
  "All",
  "Graphic Design",
  "Branding & Identity",
  "Web Design",
  "Web Development",
  "UI/UX Design",
] as const;

export type Filter = (typeof FILTERS)[number];
export type Category = Exclude<Filter, "All">;
export type GalleryItem = { src: string; alt: string; width: number; height: number; caption?: string };
export type CoverVariant = "web" | "brand" | "poster" | "portfolio" | "ui" | "collage";

export type Project = {
  slug: string;
  name: string;
  categoryLabel: string;
  categories: Category[];
  summary: string;
  cover: CoverVariant;
  grid: string; // largeur dans la grille "Selected Works" (colonnes sur 12)
  year?: string;
  role?: string;
  image?: string;
  screens?: { desktop?: string; mobile?: string; desktopRatio?: number; mobileRatio?: number }; // captures des mockups (ratio = largeur / hauteur)
  gallery?: GalleryItem[]; // visuels supplémentaires affichés sur la page détaillée
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "dynamique-innovation-service",
    name: "Dynamique Innovation Service",
    categoryLabel: "Web Design & Development",
    categories: ["Web Design", "Web Development"],
    summary: "Conception visuelle et développement du site de Dynamique Innovation Service.",
    cover: "web",
    grid: "md:col-span-7",
    image: "/projects/dis-cover.jpg",
    link: "https://dis.perlenecommande.com",
    screens: {
      desktop: "/projects/dis-desktop.jpg",
      mobile: "/projects/dis-mobile.jpg",
      desktopRatio: 2.077,
      mobileRatio: 0.518,
    },
    gallery: [
      { src: "/projects/dis-maquette-figma.jpg", alt: "Maquette Figma du site vitrine de Dynamique Innovation Service", width: 671, height: 568, caption: "Maquette Figma de la page d’accueil" },
    ],
  },
  {
    slug: "caresse-care",
    name: "Caresse Care",
    categoryLabel: "Graphic Design & Branding",
    categories: ["Graphic Design", "Branding & Identity"],
    summary: "Identité visuelle et supports graphiques pour Caresse Care.",
    cover: "brand",
    grid: "md:col-span-5",
    image: "/projects/caresse-cover.jpg",
    gallery: [
      { src: "/projects/caresse-harmattan.jpg", alt: "Affiche Caresse Care : L’harmattan arrive", width: 853, height: 1280 },
      { src: "/projects/caresse-octobre-rose.jpg", alt: "Affiche Caresse Care : Octobre rose", width: 1024, height: 1280 },
      { src: "/projects/caresse-inci.jpg", alt: "Affiche Caresse Care : Lire un INCI", width: 864, height: 1080 },
      { src: "/projects/caresse-decembre.jpg", alt: "Affiche Caresse Care : Bon mois de Décembre", width: 510, height: 638 },
    ],
  },
  {
    slug: "allo-patron",
    name: "Allo Patron",
    categoryLabel: "Graphic Design",
    categories: ["Graphic Design"],
    summary: "Création graphique pour Allo Patron.",
    cover: "poster",
    grid: "md:col-span-5",
    image: "/projects/allopatron-cover.jpg",
    gallery: [
      { src: "/projects/allopatron-debut-semaine.jpg", alt: "Affiche Allo Patron : Bon début de semaine à tous", width: 1127, height: 1600 },
      { src: "/projects/allopatron-weekend.jpg", alt: "Visuel Allo Patron : Bon week-end", width: 1080, height: 1080 },
      { src: "/projects/allopatron-assistance.jpg", alt: "Affiche Allo Patron : Bon début de semaine", width: 906, height: 1280 },
    ],
  },
  {
    slug: "jude-portfolio",
    name: "JUDE Portfolio",
    categoryLabel: "Web Development",
    categories: ["Web Development", "Web Design"],
    summary: "Ce portfolio : direction artistique, interactions et développement frontend.",
    cover: "portfolio",
    grid: "md:col-span-7",
    image: "/projects/portfolio-cover.jpg",
    link: "https://jude-portfolio-eight.vercel.app",
    screens: {
      desktop: "/projects/portfolio-desktop.jpg",
      mobile: "/projects/portfolio-mobile.jpg",
      desktopRatio: 2.889,
      mobileRatio: 0.585,
    },
    year: "2026",
  },
  {
    slug: "plateforme-hospitaliere",
    name: "Plateforme hospitalière",
    categoryLabel: "UI/UX & Web Development",
    categories: ["UI/UX Design", "Web Development"],
    summary: "Conception d'interfaces et développement web d'une plateforme hospitalière.",
    cover: "ui",
    grid: "md:col-span-7",
  },
  {
    slug: "communication-visuelle",
    name: "Projets de communication visuelle",
    categoryLabel: "Graphic Design",
    categories: ["Graphic Design"],
    summary: "Affiches, flyers et supports de communication.",
    cover: "collage",
    grid: "md:col-span-5",
    image: "/projects/comm-cover.jpg",
    gallery: [
      { src: "/projects/comm-perlene-dg-mobile.jpg", alt: "Affiche Perlène DG Mobile", width: 1127, height: 1600 },
      { src: "/projects/comm-promo-perlene.jpg", alt: "Affiche Spéciale promo Perlène WABAAA", width: 1127, height: 1600 },
      { src: "/projects/comm-promo-pack.jpg", alt: "Visuel Spéciale promo Perlène : pack intégral", width: 1080, height: 1350 },
      { src: "/projects/comm-recrutement.jpg", alt: "Affiche de recrutement : équipe créative et professionnelle", width: 410, height: 578 },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const caseStudySections = [
  {
    id: "context",
    title: "Contexte et problématique",
    hint: "Qui est le client, quel besoin, quel problème à résoudre.",
  },
  { id: "goals", title: "Objectifs", hint: "Ce que le projet devait accomplir, de façon mesurable si possible." },
  {
    id: "research",
    title: "Recherche et réflexion",
    hint: "Références, analyse de l'existant, décisions prises et pourquoi.",
  },
  {
    id: "art",
    title: "Direction artistique",
    hint: "Couleurs, typographies, style visuel et les raisons de ces choix.",
  },
  { id: "mockups", title: "Maquettes et interfaces", hint: "Écrans, maquettes, mockups ordinateur et smartphone." },
  { id: "dev", title: "Développement frontend", hint: "Technologies utilisées, difficultés rencontrées, solutions." },
  { id: "features", title: "Fonctionnalités", hint: "Les fonctionnalités principales livrées." },
  { id: "result", title: "Résultat final", hint: "Le livrable, les retours, la suite du projet." },
] as const;
