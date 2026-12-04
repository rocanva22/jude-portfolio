import { cn } from "@/lib/cn";

export default function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border border-dashed border-line px-4 py-3 text-sm leading-relaxed text-muted/80",
        className,
      )}
    >
      <span className="mr-2 rounded-full bg-accent/15 px-2 py-0.5 font-tech text-xs text-glow">
        À renseigner
      </span>
      {children}
    </div>
  );
}
