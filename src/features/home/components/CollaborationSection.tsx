import { ShortName } from "@/components/shared/branding/InstituteName";
import { site } from "@/config/site.config";
import { Action } from "@/components/shared/CallToAction";
import { display, heading, prose, wrap } from "@/components/shared/styles";
export function CollaborationSection() {
  return (
    <section className="bg-institute-primary">
      <div className={`${wrap} ${heading} py-[clamp(3rem,4.6vw,4.5rem)]`}>
        <div>
          <h2 className={display}>
            Collaborate with <ShortName />
          </h2>
          <p className={`${prose} text-prose mt-3.5`}>
            Contact us about joint research, workshops or institutional partnerships.
          </p>
        </div>
        <Action
          variant="inverse"
          className="max-phone:mt-5 shrink-0"
          href={"mailto:" + site.research}
        >
          {site.research}
        </Action>
      </div>
    </section>
  );
}
