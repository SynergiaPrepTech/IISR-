import { display, ruled, wrap } from "@/components/shared/styles";
/** The ivory band that opens a page. */
export function PageHeader({
  heading,
  children,
}: {
  heading: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-ivory">
      <div
        className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
      >
        <h1 className={`${display} ${ruled} animate-rule-in`}>{heading}</h1>
        {children && (
          <p className="text-text-secondary max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
