import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Sora } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import Providers from "@/components/layout/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

const description =
  "Portfolio de Jude, Creative Designer & Frontend Developer basé au Bénin : identités visuelles, interfaces modernes et expériences web immersives.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.title}`, template: `%s — ${site.name}` },
  description,
  keywords: [
    "portfolio",
    "designer graphique",
    "développeur frontend",
    "Next.js",
    "UI/UX",
    "branding",
    "Bénin",
  ],
  authors: [{ name: site.fullName }],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.title}`,
    description,
    siteName: site.name,
    locale: "fr_FR",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description },
};

export const viewport: Viewport = {
  themeColor: "#080b0a",
  colorScheme: "dark light",
};

// Applique le thème avant le premier affichage (évite le flash). Sombre par défaut.
const themeScript = `(function(){try{var t=localStorage.getItem('jude-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.title,
  url: site.url,
  address: { "@type": "PostalAddress", addressCountry: "BJ" },
  sameAs: site.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${space.variable} ${inter.variable} ${sora.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}main{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[130] -translate-y-24 rounded-full bg-accent px-5 py-3 font-tech text-sm text-on-accent transition-transform focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
