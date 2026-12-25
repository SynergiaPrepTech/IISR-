import { Fragment } from "react";
import { site } from "@/config/site.config";
import { InstituteName, ShortName } from "./InstituteName";
const names = new RegExp(`(${site.name}|IISRR)`);
/** Sets the institute's full and short names in Old English within a line of text. */
export function BrandText({ children }: { children: string }) {
  return children
    .split(names)
    .map((part, i) =>
      part === site.name ? (
        <InstituteName key={i} />
      ) : part === "IISRR" ? (
        <ShortName key={i} />
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}
