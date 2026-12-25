import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { Action } from "@/components/shared/CallToAction";
import { formatDate } from "@/utils/formatDate";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function FeaturedJournal({ journal: j }: Pick<Home, "journal">) {
  return (
    <section className="publication" id="journal">
      {j ? (
        <div className="wrap space split">
          <div>
            <h2>
              <BrandText>{j.name}</BrandText>
            </h2>
            <strong>
              Volume {j.volume} · Issue {j.issue} · {formatDate(j.date)}
            </strong>
            <p>
              <BrandText>{j.description}</BrandText>
            </p>
            <small>
              Online ISSN {j.online} · Print ISSN {j.print}
            </small>
            <div className="line">
              <Action variant="solid" href={j.url}>
                Read issue
              </Action>
              <Action href={j.archive}>Browse archive</Action>
              <Action href={j.guide}>Author guidelines</Action>
            </div>
          </div>
          {j.cover && (
            <figure>
              <figcaption>
                <BrandText>{j.cover.caption}</BrandText>
              </figcaption>
              <Image src={j.cover.src} width={360} height={520} alt={j.cover.alt} />
            </figure>
          )}
        </div>
      ) : (
        <div className="wrap space">
          <h2>Journal</h2>
          <Action href={links.archive}>Browse previous issues</Action>
        </div>
      )}
    </section>
  );
}
