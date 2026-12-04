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
  screens?: { desktop?: string; mobile?: string }; // captures pour les mockups de la page détaillée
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
    year: "2026",
    role: "Design et developpement frontend",
    image: "/projects/dis-couverture.jpg",
    screens: {
      desktop: "/projects/dis-ordinateur.jpg",
      mobile: "/projects/dis-mobile.jpeg"
    },
    link: "https://dis.perlenecommande.com/"
  },
  {
    slug: "caresse-care",
    name: "Caresse Care",
    categoryLabel: "Graphic Design & Branding",
    categories: ["Graphic Design", "Branding & Identity"],
    summary: "Identité visuelle et supports graphiques pour Caresse Care.",
    cover: "brand",
    grid: "md:col-span-5",
  },
  {
    slug: "allo-patron",
    name: "Allo Patron",
    categoryLabel: "Graphic Design",
    categories: ["Graphic Design"],
    summary: "Création graphique pour Allo Patron.",
    cover: "poster",
    grid: "md:col-span-5",
  },
  {
    slug: "jude-portfolio",
    name: "JUDE Portfolio",
    categoryLabel: "Web Development",
    categories: ["Web Development", "Web Design"],
    summary: "Ce portfolio : direction artistique, interactions et développement frontend.",
    cover: "portfolio",
    grid: "md:col-span-7",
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
