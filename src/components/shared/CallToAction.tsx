import { ArrowUpRight, ArrowRight } from "lucide-react";
export function Action({
  href,
  children,
  variant = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: string;
}) {
  const Icon = href.startsWith("#") ? ArrowRight : ArrowUpRight;
  return (
    <a href={href} className={"action " + variant}>
      {children}
      <Icon aria-hidden size={18} />
    </a>
  );
}
