import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { Action } from "@/components/shared/CallToAction";
import {
  display,
  line,
  meta,
  note,
  prose,
  split,
  wrap,
} from "@/components/shared/styles";
import { formatDate } from "@/utils/formatDate";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function FeaturedJournal({ journal: j }: Pick<Home, "journal">) {
  return (
    <section
      className="group/journal border-institute-primary bg-soft-cream border-y"
      id="journal"
    >
      {j ? (
        <div className={`${wrap} ${split} py-section grid-cols-[1fr_1.5fr]`}>
          <div>
            <h2 className={`${display} mb-6`}>
              <BrandText>{j.name}</BrandText>
            </h2>
            <strong className={meta}>
              Volume {j.volume} · Issue {j.issue} · {formatDate(j.date)}
            </strong>
            <p className={`${prose} text-prose mt-[18px]`}>
              <BrandText>{j.description}</BrandText>
            </p>
            <small className={`${note} mt-5`}>
              Online ISSN {j.online} · Print ISSN {j.print}
            </small>
            <div className={`${line} mt-[30px] flex-wrap gap-x-7 gap-y-3.5`}>
              <Action variant="solid" href={j.url}>
                Read issue
              </Action>
              <Action href={j.archive}>Browse archive</Action>
              <Action href={j.guide}>Author guidelines</Action>
            </div>
          </div>
          {j.cover && (
            <figure className="-order-1">
              <figcaption className="text-text-secondary mb-[18px] block text-[0.94rem] leading-normal font-[550] text-balance">
                <BrandText>{j.cover.caption}</BrandText>
              </figcaption>
              <Image
                src={j.cover.src}
                width={360}
                height={520}
                alt={j.cover.alt}
                className="ease-editorial max-phone:w-[230px] h-auto w-[min(100%,360px)] transform-[perspective(1100px)_rotateY(9deg)] shadow-[-6px_2px_0_var(--color-rule-muted),0_22px_36px_rgb(from_var(--color-text-primary)_r_g_b/20%)] transition-transform duration-500 group-focus-within/journal:transform-[perspective(1100px)_rotateY(0)] group-hover/journal:transform-[perspective(1100px)_rotateY(0)]"
              />
            </figure>
          )}
        </div>
      ) : (
        <div className={`${wrap} py-section`}>
          <h2 className={`${display} mb-6`}>Journal</h2>
          <Action href={links.archive}>Browse previous issues</Action>
        </div>
      )}
    </section>
  );
}
