import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center gap-8 pt-28">
      <p className="font-display text-[clamp(6rem,24vw,18rem)] font-bold leading-none text-outline">404</p>
      <h1 className="font-display text-3xl font-bold sm:text-5xl">Cette page n&apos;existe pas.</h1>
      <p className="max-w-md text-muted">Le lien est peut-être incorrect, ou la page a été déplacée.</p>
      <Button href="/">Retour à l&apos;accueil</Button>
    </section>
  );
}
