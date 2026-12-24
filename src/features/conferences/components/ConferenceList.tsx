import Image from "next/image";
import { workshop } from "../data/workshop";
import { links } from "@/config/site.config";
import type { Home } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
import { Action } from "@/components/shared/CallToAction";
export function ConferenceList({
  events,
  today,
}: {
  events: Home["events"];
  today: string;
}) {
  const upcoming = events
    .filter((e) => e.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
  const list = upcoming.length
    ? upcoming
    : events.slice().sort((a, b) => b.end.localeCompare(a.end));
  return (
    <section className="tint" id="events">
      <div className="wrap space">
        <div className="line heading">
          <h2>
            {upcoming.length
              ? "Current and upcoming events"
              : "Past conferences and workshops"}
          </h2>
          <Action href={links.notices}>Event announcements</Action>
        </div>
        <div className="meetings">
          {list.map((e) => (
            <article key={e.title + e.start}>
              {e.start === workshop.start && e.title === workshop.title && (
                <a className="event-photo" href={e.url}>
                  <Image
                    src={workshop.src}
                    alt={workshop.alt}
                    width={1280}
                    height={829}
                    sizes="(max-width:700px) 89vw, (min-width:1570px) 640px, 42vw"
                  />
                </a>
              )}
              <strong>
                {e.category} · {formatDate(e.start)}
                {e.start !== e.end && " – " + formatDate(e.end)}
              </strong>
              <h3>{e.title}</h3>
              <p>
                {e.location} ·{" "}
                <span>
                  Registration {e.end < today ? "closed" : e.registration.toLowerCase()}
                </span>
              </p>
              <Action href={e.url}>Event details</Action>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
