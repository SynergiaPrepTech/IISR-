import { prose, title } from "@/components/shared/styles";
/** A bordered note. Its container announces it, so it has no role of its own. */
export function SuccessMessage({
  heading,
  children,
}: {
  heading: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-institute-primary bg-soft-cream border px-5.5 py-5">
      <h2 className={`${title} text-title`}>{heading}</h2>
      {children && <div className={`${prose} text-prose`}>{children}</div>}
    </div>
  );
}
