import { FadeUp } from "@/components/animations/FadeUp";
import { Action } from "@/components/shared/CallToAction";
import { display, prose, ruled, title, wrap } from "@/components/shared/styles";
import { links } from "@/config/site.config";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
const destinations = [
  ["Current journal", "The latest issue and its articles.", "/#journal"],
  ["Author guidelines", "How to prepare and submit a manuscript.", links.guide],
  ["Conferences and events", "Programmes and past events.", "/#events"],
  ["Think Tank", "The scholars who advise the institute.", "/think-tank"],
];
export function NotFound() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Page not found</h1>
          <p className="text-text-secondary animate-rise-in max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            There is no page at this address. It may have moved, or the link may be
            mistyped.
          </p>
        </div>
      </section>
      <section
        className={`${wrap} py-section max-tablet:grid-cols-[1fr] max-tablet:gap-10 grid grid-cols-[1fr_1.5fr] gap-[7%]`}
      >
        <div>
          <h2 className={`${title} text-title`}>Where to go next</h2>
          <p className={`${prose} text-prose mt-3.5`}>
            Start again from the homepage, or tell us which page you were looking for.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Action variant="solid" href="/">
              Go to the homepage
            </Action>
            <Action href="/contact">Contact us</Action>
          </div>
        </div>
        <ul className="border-rule border-t">
          {destinations.map(([label, description, href]) => (
            <li key={label} className="border-rule border-b py-4">
              <Action href={href}>{label}</Action>
              <p className={`${prose} text-prose`}>{description}</p>
            </li>
          ))}
        </ul>
      </section>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
