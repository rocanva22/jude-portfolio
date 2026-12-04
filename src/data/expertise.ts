export type ExpertiseItem = {
  id: "graphic" | "uiux" | "frontend" | "creativity";
  title: string;
  items: string[];
  description: string;
};

// Pas de niveaux de maîtrise ni de certifications : uniquement les domaines et les outils/compétences.
export const expertise: ExpertiseItem[] = [
  {
    id: "graphic",
    title: "Graphic Design",
    items: [
      "Identité visuelle",
      "Création de logos",
      "Affiches publicitaires",
      "Flyers et supports de communication",
      "Branding",
      "Design éditorial",
    ],
    description:
      "Des identités et des supports qui racontent une marque de façon claire, cohérente et reconnaissable.",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    items: [
      "Conception d'interfaces",
      "Wireframing",
      "Prototypage",
      "Design System",
      "Responsive Design",
      "Expérience utilisateur",
    ],
    description:
      "Des parcours pensés pour l'utilisateur, du premier wireframe au prototype prêt à être développé.",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    description:
      "Des interfaces rapides, accessibles et fidèles aux maquettes, construites avec un code propre et réutilisable.",
  },
  {
    id: "creativity",
    title: "Digital Creativity",
    items: [
      "Direction artistique",
      "Création de concepts visuels",
      "Motion Design",
      "Intégration d'animations",
      "Expérimentation graphique",
    ],
    description:
      "Le terrain d'expérimentation : concepts, mouvement et détails qui donnent du caractère à un projet.",
  },
];
