import { ArrowUpRight, ArrowRight } from "lucide-react";
import { actionIcon, actionStyles, type ActionVariant } from "./styles";
export function Action({
  href,
  children,
  variant = "plain",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ActionVariant;
  /** Placement only, such as margins. */
  className?: string;
}) {
  const Icon = href.startsWith("#") ? ArrowRight : ArrowUpRight;
  return (
    <a href={href} className={`${actionStyles[variant]} ${className}`.trim()}>
      {children}
      <Icon
        aria-hidden
        size={18}
        // Arrows carry the gold beside charcoal link text.
        className={variant === "plain" ? `${actionIcon} text-accent-dark` : actionIcon}
      />
    </a>
  );
}
