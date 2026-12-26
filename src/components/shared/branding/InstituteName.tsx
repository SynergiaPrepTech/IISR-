import { site } from "@/config/site.config";
/* Blackletter has a small x-height and one weight, so it is enlarged and never emboldened. */
const lettering = "font-blackletter font-normal [font-synthesis:none]";
/**
 * The institute's name in Old English lettering. Inside running text its line height is
 * reduced, so the larger lettering does not open up the line spacing.
 */
export function InstituteName({ className = "text-[1.18em]" }: { className?: string }) {
  return (
    <span className={`${lettering} tracking-[0.005em] [p>&]:leading-none ${className}`}>
      {site.name}
    </span>
  );
}
/** The short form, IISRR, in the same lettering. It is all capitals, so barely enlarged. */
export function ShortName() {
  return (
    <span
      className={`${lettering} text-[1.05em] leading-none tracking-[0.02em] whitespace-nowrap`}
    >
      IISRR
    </span>
  );
}
