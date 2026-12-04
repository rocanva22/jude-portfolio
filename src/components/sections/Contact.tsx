import RevealText from "@/components/animations/RevealText";
import SocialLinks from "@/components/ui/SocialLinks";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="section-y relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="glow-blob pointer-events-none absolute -left-40 bottom-0 h-[40rem] w-[40rem] opacity-40"
      />
      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <RevealText
            text="HAVE A PROJECT IN MIND?"
            as="h2"
            className="font-display text-[clamp(2.8rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-tight"
          />
          <p className="mt-8 max-w-sm font-display text-2xl leading-snug">
            Let&apos;s create something extraordinary together.
          </p>

          <div className="mt-12 border-t border-line pt-8">
            <p className="mb-5 font-tech text-sm text-muted">Écrire ou suivre</p>
            <SocialLinks className="grid grid-cols-2 gap-x-6 gap-y-4" includeEmail />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
