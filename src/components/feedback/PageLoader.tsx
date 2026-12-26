import { ShortName } from "@/components/shared/branding/InstituteName";
import { Loader } from "./Loader";
/** Holds the hero's place while the page streams in. */
export function PageLoader() {
  return (
    <div
      role="status"
      className="bg-text-primary text-surface grid min-h-[calc(100svh-var(--bar)-var(--masthead))] place-content-center justify-items-center gap-5"
    >
      <Loader />
      <p className="text-prose max-w-[64ch] leading-[1.65] text-pretty">
        Loading <ShortName /> publications and programmes…
      </p>
    </div>
  );
}
