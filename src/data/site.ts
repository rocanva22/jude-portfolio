// ─────────────────────────────────────────────────────────────────────────────
//  Données globales du portfolio — modifiez ce fichier pour personnaliser le site.
//  Tout champ vide ("") est traité comme "à renseigner" et s'affiche en conséquence.
// ─────────────────────────────────────────────────────────────────────────────

export type Social = { key: string; label: string; href: string };

export const site = {
  name: "JUDE",
  fullName: "Jude Dossounon",
  title: "Creative Designer & Frontend Developer",
  signature: ["DESIGN WITH PURPOSE.", "DEVELOP WITH PASSION."],
  hook: "Je transforme les idées en expériences numériques remarquables.",
  intro:
    "Je conçois des identités visuelles et développe des expériences web qui allient esthétique, créativité et performance.",
  location: "Benin, Afrique de l'Ouest",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // 1) Déposez votre photo dans /public/portrait/ puis changez ce chemin.
  portrait: {
    src: "/portrait/portrait.jpeg",
    alt: "Portrait de Jude",
  },

  // 2) Déposez votre CV dans /public/cv/ puis renseignez par ex. "/cv/jude-cv.pdf".
  cvUrl: "/cv/jude-cv.pdf",

  // 3) Coordonnées (laissez "" tant que non renseignées).
  email: "roneldossounon2004@gmail.com",
  socials: [
    { key: "whatsapp", label: "WhatsApp", href: "https://wa.me/22953946453" },
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1EDReZwmmu/?mibextid=wwXIfr" },
    { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@kidsonboyz?_r=1&_t=ZS-9BwS8FLsrIY" },
    { key: "github", label: "GitHub", href: "https://github.com/rocanva22" },
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/j_u_d_e_n_e_l_o?fqnt=d2J2ZXEyN2wxMXE3&utm_source=qr" },
  ] satisfies Social[],
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Works", href: "/#works" },
  { label: "Contact", href: "/#contact" },
];
