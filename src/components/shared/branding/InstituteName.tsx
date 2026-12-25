import { site } from "@/config/site.config";
/** The institute's name in Old English lettering. */
export function InstituteName() {
  return <span className="institute-name">{site.name}</span>;
}
/** The short form, IISRR, in the same lettering. */
export function ShortName() {
  return <span className="institute-name short">IISRR</span>;
}
