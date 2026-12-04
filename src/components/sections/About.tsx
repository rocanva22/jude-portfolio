import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Placeholder from "@/components/ui/Placeholder";
import Button from "@/components/ui/Button";

const pillars = [
  {
    n: "01",
    title: "Créativité",
    text: "Imaginer des concepts visuels uniques et créer des identités qui se distinguent.",
  },
  {
    n: "02",
    title: "Technologie",
    text: "Transformer les idées en interfaces web modernes, fonctionnelles et performantes.",
  },
  {
    n: "03",
    title: "Expérience",
    text: "Concevoir des expériences numériques intuitives, esthétiques et accessibles.",
  },
];

const facts = [
  { label: "Basé au", value: "Afrique de l'Ouest" },
  { label: "Formation", value: "IFRI / UAC — Internet et Multimédia" },
  { label: "Disciplines", value: "Graphic design, UI/UX, développement frontend" },
  { label: "Disponibilité", value: "Available for select projects" },
];

export default function About() {
  return (
    <section id="about" className="section-y relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="text-outline pointer-events-none absolute -left-6 top-6 select-none font-display text-[30vw] font-bold leading-none opacity-[0.06]"
      >
        JUDE
      </div>

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading title="BEHIND THE PIXELS." subtitle="A CREATIVE MIND. A DIGITAL APPROACH." />

            <p className="mt-10 max-w-md font-display text-2xl leading-snug">{site.hook}</p>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Je suis un créatif du numérique spécialisé dans le design graphique et le développement frontend. Basé au
              Bénin, je travaille à la jonction entre l&apos;image, l&apos;interface et le code.
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Développeur frontend et graphiste créatif, passionné par la création de sites web modernes et de designs 
              visuels percutants.Compétent en UI/UX, identité de marque, HTML, CSS et JavaScript, doté d’une grande 
              créativité et d’une réelle capacité à résoudre des problèmes.
            </p>

            <div className="mt-10">
              {site.cvUrl ? (
                <Button href={site.cvUrl} icon="download" download external>
                  Télécharger mon CV
                </Button>
              ) : (
                <Button disabled icon="download" variant="ghost" magnetic={false}>
                  CV bientôt disponible
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-2 font-tech text-sm text-muted">Mon approche repose sur trois piliers.</p>
          <ol>
            {pillars.map((p) => (
              <li
                key={p.n}
                className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-9 transition-colors duration-500 hover:border-accent md:gap-10"
              >
                <span className="text-outline font-display text-5xl font-bold leading-none transition-colors duration-500 group-hover:text-accent md:text-7xl">
                  {p.n}
                </span>
                <div className="transition-transform duration-500 group-hover:translate-x-2">
                  <h3 className="font-display text-3xl font-bold md:text-4xl">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-10 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-tech text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
