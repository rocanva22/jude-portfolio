import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/cn";
import Magnetic from "@/components/animations/Magnetic";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  icon?: "arrow" | "up-right" | "download" | "none";
  magnetic?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  external?: boolean;
  download?: boolean;
};

export default function Button({
  children,
  href,
  variant = "primary",
  icon = "arrow",
  magnetic = true,
  className,
  type = "button",
  disabled,
  onClick,
  external,
  download,
}: Props) {
  const styles = cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5 font-tech text-sm font-medium transition-colors duration-300",
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-glow"
      : "border border-line text-fg hover:border-accent hover:text-glow",
    disabled && "pointer-events-none opacity-50",
    className,
  );

  const Icon = icon === "arrow" ? ArrowRight : icon === "up-right" ? ArrowUpRight : icon === "download" ? Download : null;
  const inner = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          size={18}
          aria-hidden
          className={cn(
            "transition-transform duration-300",
            icon === "download" ? "group-hover:translate-y-0.5" : "group-hover:translate-x-1",
          )}
        />
      )}
    </>
  );

  let node: React.ReactNode;
  if (href) {
    const internalPage = href.startsWith("/") && !href.startsWith("/#");
    node = internalPage ? (
      <Link href={href} className={styles}>
        {inner}
      </Link>
    ) : (
      <a
        href={href}
        className={styles}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  } else {
    node = (
      <button type={type} onClick={onClick} disabled={disabled} className={styles}>
        {inner}
      </button>
    );
  }

  return magnetic ? <Magnetic>{node}</Magnetic> : <>{node}</>;
}
