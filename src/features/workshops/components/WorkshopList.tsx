import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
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
    <section id="training" className="training">
      <div className="wrap space split">
        <div>
          <h2>Training and workshops</h2>
          {list.map((e) => (
            <article key={e.title + e.start}>
              <strong>
                {formatDate(e.start)}
                {e.start !== e.end && " – " + formatDate(e.end)}
              </strong>
              <h3>
                <BrandText>{e.title}</BrandText>
              </h3>
              <p>
                {e.location} · Registration{" "}
                {e.end < today ? "closed" : e.registration.toLowerCase()}
              </p>
              <Action href={e.url}>Workshop details</Action>
            </article>
          ))}
          <div className="line">
            <Action variant="outlineBtn" href={links.training}>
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
                sizes="(max-width: 700px) 89vw, 52vw"
              />
            </ImageReveal>
          </figure>
        )}
      </div>
    </section>
  );
}
