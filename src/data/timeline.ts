export type TimelineEntry = {
  id: string;
  kind: string;
  period: string; // "" = à renseigner
  organization: string; // "" = à renseigner
  role: string; // "" = à renseigner
  description: string; // "" = à renseigner
};

// Seules les informations fournies par Jude sont renseignées. Le reste est à compléter.
export const timeline: TimelineEntry[] = [
  {
    id: "ifri",
    kind: "Parcours académique",
    period: "2021-2026",
    organization: "IFRI / UAC",
    role: "Étudiant — Internet et Multimédia",
    description: "Spécialisé en Internet et Multimédia. Instance de soutenance de fin d’études portant sur la conception et le développement d’une plateforme numérique basée sur des microservices, alliant conception UI/UX, développement frontend et technologies web modernes.",
  },
  {
    id: "Stage academique en infographie et graphisme à RHOF",
    kind: "Expérience Académique",
    period: "Août 2024 - Mars 2026",
    organization: "RHOF Multiservice",
    role: "Stagiaire-Apprenant-Professeur",
    description: "Apprantissage avancé du logiciel Photoshop, conception de manuel scolaire, impression et enseignement",
  },
  {
    id: "NOVATECH",
    kind: "Experience Professionnelle",
    period: "2025 - Avril 2026",
    organization: "NOVATECH",
    role: "Conception et développement",
    description: "Concevoir et développer des sites web et des applications web modernes et adaptatifs pour des clients. L'accent est mis sur une interface utilisateur (UI) et une expérience utilisateur (UX) épurées, sur la performance et sur une approche « mobile-first ».",
  },
  {
    id: "Caresse Care",
    kind: "Experience Professionnelle",
    period: "2021 - Aujourd'hui",
    organization: "Caresse Care",
    role: "Graphiste remote",
    description: "Créez des logos, des identités de marque, des visuels pour les réseaux sociaux, des flyers, des affiches ainsi que d’autres supports imprimés et numériques pour l'entreprises et des marques personnelles.",
  },
  {
    id: "achievements",
    kind: "Réalisations importantes",
    period: "Juillet 2026 - Aujourd'hui",
    organization: "Evolutio Systheme Technologie Sarl",
    role: "Graphiste & Developpeur",
    description: "Créez des visuels pour les réseaux sociaux, des flyers, des affiches ainsi que d’autres supports imprimés et numériques pour l'entreprises et des marques personnelles. Developpement de site internet pour Dynamique Innovation Systheme et preparation de projet de soutenance.",
  },
];
