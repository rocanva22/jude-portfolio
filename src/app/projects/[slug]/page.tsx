import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudySections, getProject, projects } from "@/data/projects";
import ProjectCover from "@/components/ui/ProjectCover";
import DeviceMockups from "@/components/ui/DeviceMockups";
import Placeholder from "@/components/ui/Placeholder";
import Button from "@/components/ui/Button";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
  };
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-0">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 60vw, 90vw" className="object-cover object-top" />
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const isDigital = project.categories.some((c) => ["Web Design", "Web Development", "UI/UX Design"].includes(c));

  const meta = [
    { label: "Catégorie", value: project.categoryLabel },
    { label: "Année", value: project.year },
    { label: "Rôle", value: project.role },
  ];

  return (
    <article className="pt-28 md:pt-36">
      <div className="container-x">
        <a
          href="/#works"
          className="group inline-flex items-center gap-2 font-tech text-sm text-muted transition-colors hover:text-glow"
        >
          <ArrowLeft size={16} aria-hidden className="transition-transform group-hover:-translate-x-1" />
          Selected Works
        </a>

        <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight">
          {project.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="font-tech text-sm text-muted">{m.label}</dt>
              <dd className="mt-1 font-display text-lg">
                {m.value ?? <span className="text-muted/60">À renseigner</span>}
              </dd>
            </div>
          ))}
          <div>
            <dt className="font-tech text-sm text-muted">Lien</dt>
            <dd className="mt-1">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-lg transition-colors hover:text-glow"
                >
                  Voir le projet en ligne <ArrowUpRight size={16} aria-hidden />
                </a>
              ) : (
                <span className="font-display text-lg text-muted/60">À renseigner</span>
              )}
            </dd>
          </div>
        </dl>

        <div className="mt-14 aspect-[4/3] overflow-hidden rounded-sm border border-line bg-panel md:aspect-[16/10]">
          <ProjectCover variant={project.cover} title={project.name} image={project.image} priority sizes="100vw" />
        </div>
      </div>

      {/* Étude de cas */}
      <div className="container-x mt-24 md:mt-36">
        {caseStudySections.map((s) => (
          <section key={s.id} aria-labelledby={`cs-${s.id}`} className="grid gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
            <h2 id={`cs-${s.id}`} className="font-display text-2xl font-bold sm:text-3xl lg:col-span-4">
              <span className="lg:sticky lg:top-28 lg:block">
                {s.id === "mockups" && !isDigital ? "Visuels et supports" : s.title}
              </span>
            </h2>

            <div className="lg:col-span-8">
              {s.id === "mockups" ? (
                <div className="pb-4">
                  {isDigital && (
                    <>
                      <DeviceMockups
                        desktopRatio={project.screens?.desktopRatio}
                        mobileRatio={project.screens?.mobileRatio}
                        desktop={
                          project.screens?.desktop ? (
                            <Shot src={project.screens.desktop} alt={`${project.name} — version ordinateur`} />
                          ) : (
                            <ProjectCover variant={project.cover} title={project.name} />
                          )
                        }
                        mobile={
                          project.screens?.mobile ? (
                            <Shot src={project.screens.mobile} alt={`${project.name} — version mobile`} />
                          ) : (
                            <ProjectCover variant={project.cover} title={project.name} />
                          )
                        }
                      />
                      {!project.screens && (
                        <Placeholder className="mt-6">
                          Captures d&apos;écran ordinateur et smartphone : renseignez <code>screens</code> dans
                          src/data/projects.ts.
                        </Placeholder>
                      )}
                    </>
                  )}

                  {project.gallery && project.gallery.length > 0 ? (
                    <div className={`columns-1 gap-4 sm:columns-2 ${isDigital ? "mt-14" : ""}`}>
                      {project.gallery.map((g) => (
                        <figure key={g.src} className="mb-4 break-inside-avoid">
                          <Image
                            src={g.src}
                            alt={g.alt}
                            width={g.width}
                            height={g.height}
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                            className="h-auto w-full rounded-sm border border-line"
                          />
                          {g.caption && <figcaption className="mt-2 font-tech text-sm text-muted">{g.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  ) : (
                    !isDigital && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-3">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="grid aspect-[4/5] place-items-center border border-dashed border-line px-4 text-center font-tech text-sm text-muted/70"
                            >
                              Visuel {i + 1} à ajouter
                            </div>
                          ))}
                        </div>
                        <Placeholder className="mt-6">{s.hint}</Placeholder>
                      </>
                    )
                  )}
                </div>
              ) : (
                <Placeholder>{s.hint}</Placeholder>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Projet suivant */}
      <div className="container-x border-t border-line py-16 md:py-24">
        <p className="font-tech text-sm text-muted">Projet suivant</p>
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-4 flex flex-wrap items-end justify-between gap-6"
        >
          <span className="font-display text-[clamp(2rem,6vw,5rem)] font-bold leading-none tracking-tight transition-colors group-hover:text-glow">
            {next.name}
          </span>
          <span className="inline-flex items-center gap-2 font-tech text-sm">
            View Project <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </Link>
        <div className="mt-12">
          <Button href="/#contact" variant="ghost" icon="arrow">
            Parlons de votre projet
          </Button>
        </div>
      </div>
    </article>
  );
}
