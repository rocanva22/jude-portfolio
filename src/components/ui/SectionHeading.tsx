import RevealText from "@/components/animations/RevealText";
import { cn } from "@/lib/cn";

export default function SectionHeading({
  title,
  subtitle,
  className,
  titleClassName,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <header className={cn("max-w-4xl", className)}>
      <RevealText
        text={title}
        as="h2"
        className={cn(
          "font-display text-[clamp(2.6rem,7.5vw,6.5rem)] font-bold leading-[0.92] tracking-tight",
          titleClassName,
        )}
      />
      {subtitle && <p className="mt-6 font-tech text-sm tracking-[0.06em] text-muted sm:text-base">{subtitle}</p>}
    </header>
  );
}
