import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import {
  bleedRight,
  bleedText,
  display,
  line,
  meta,
  prose,
  split,
  title,
} from "@/components/shared/styles";
import { links, official } from "@/config/site.config";
import { workshop } from "@/features/conferences/data/workshop";
import type { Home } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
export function WorkshopList({
  events,
  today,
}: {
  events: Home["events"];
  today: string;
}) {
  if (!events.length) return null;
  const list = events.slice().sort((a, b) => b.end.localeCompare(a.end));
  const illustrated = list.some(
    (e) => e.start === workshop.start && e.title === workshop.title,
  );
  return (
    <section id="training" className="bg-warm-cream">
      <div className={`${split} ${bleedRight} py-section grid-cols-[1.1fr_1fr]`}>
        <div className={bleedText}>
          <h2 className={`${display} mb-9`}>Training and workshops</h2>
          {list.map((e) => (
            <article
              key={e.title + e.start}
              className="border-institute-primary border-t pt-[22px] pb-3.5"
            >
              <strong className={meta}>
                {formatDate(e.start)}
                {e.start !== e.end && " – " + formatDate(e.end)}
              </strong>
              <h3 className={`${title} text-title my-2`}>
                <BrandText>{e.title}</BrandText>
              </h3>
              <p className={`${prose} text-prose`}>
                {e.location} · Registration{" "}
                {e.end < today ? "closed" : e.registration.toLowerCase()}
              </p>
              <Action href={e.url}>Workshop details</Action>
            </article>
          ))}
          <div className={`${line} mt-3.5 flex-wrap gap-x-7 gap-y-3.5`}>
            <Action variant="outline" href={links.training}>
              All training
            </Action>
            <Action href={official("webinar")}>Webinars</Action>
          </div>
        </div>
        {illustrated && (
          <figure>
            <ImageReveal>
              <Image
                src={workshop.src}
                alt={workshop.alt}
                width={1280}
                height={829}
                className="aspect-[1.36]"
                sizes="(max-width: 700px) 89vw, 52vw"
              />
            </ImageReveal>
          </figure>
        )}
      </div>
    </section>
  );
}
