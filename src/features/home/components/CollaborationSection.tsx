import { site } from "@/config/site.config";
import { Action } from "@/components/shared/CallToAction";
export function CollaborationSection() {
  return (
    <section className="collaborate">
      <div className="wrap space line heading">
        <div>
          <h2>Collaborate with IISRR</h2>
          <p>Contact us about joint research, workshops or institutional partnerships.</p>
        </div>
        <Action variant="solid" href={"mailto:" + site.research}>
          {site.research}
        </Action>
      </div>
    </section>
  );
}
