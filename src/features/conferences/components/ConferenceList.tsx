import { BrandText } from "@/components/shared/branding/BrandText";
import { links } from "@/config/site.config";
import type { Home } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
import { Action } from "@/components/shared/CallToAction";
import {
  display,
  heading,
  headingSpace,
  meta,
  note,
  prose,
  title,
  wrap,
} from "@/components/shared/styles";
const group =
  "grid grid-cols-[17%_1fr] gap-[3%] border-t-2 border-institute-primary pt-[26px] max-laptop:grid-cols-[1fr] max-laptop:gap-[18px]";
const label = `${prose} text-prose font-semibold`;
type Event = Home["events"][number];
function EventRow({ event: e, today }: { event: Event; today: string }) {
  const start = new Date(e.start);
  const end = new Date(e.end);
  const part = (date: Date, options: Intl.DateTimeFormatOptions) =>
    date.toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
  const sameMonth = e.start.slice(0, 7) === e.end.slice(0, 7);
  const days =
    e.start !== e.end && sameMonth
      ? start.getUTCDate() + "–" + end.getUTCDate()
      : String(start.getUTCDate());
  return (
    <article className="border-rule max-laptop:grid-cols-[132px_1fr] max-laptop:gap-x-6 max-laptop:gap-y-4 max-phone:grid-cols-[1fr] max-phone:gap-3 grid grid-cols-[168px_1fr_auto] gap-8 pb-[30px] not-first:border-t not-first:pt-[30px]">
      <p className={`${prose} text-prose`}>
        <time dateTime={e.start} className={`${meta} block`}>
          <span className="sr-only">
            {formatDate(e.start)}
            {e.start !== e.end && " to " + formatDate(e.end)}
          </span>
          <b
            aria-hidden
            className="text-display mb-2.5 block font-serif leading-[0.9] font-normal tracking-[-0.028em]"
          >
            {days}
          </b>
          <span aria-hidden>
            {part(start, { month: "short", year: "numeric" })}
            {!sameMonth &&
              " – " + part(end, { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </time>
      </p>
      <div>
        <h3 className={`${title} text-title`}>
          <BrandText>{e.title}</BrandText>
        </h3>
        <p className={`${prose} mt-2.5 text-base`}>
          {e.category} · {e.location}
        </p>
      </div>
      <div className="max-laptop:col-start-2 max-laptop:flex max-laptop:flex-wrap max-laptop:items-center max-laptop:gap-x-6 max-laptop:gap-y-1 max-phone:col-start-1">
        <small className={`${note} max-laptop:mt-0 mt-1`}>
          Registration {e.end < today ? "closed" : e.registration.toLowerCase()}
        </small>
        <Action href={e.url}>Event details</Action>
      </div>
    </article>
  );
}
export function ConferenceList({ events, today }: { events: Event[]; today: string }) {
  const upcoming = events
    .filter((e) => e.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
  const previous = events
    .filter((e) => e.end < today)
    .sort((a, b) => b.end.localeCompare(a.end));
  return (
    <section id="events" className={`${wrap} py-section`}>
      <div className={`${heading} ${headingSpace}`}>
        <h2 className={display}>Conferences and events</h2>
        <Action className="shrink-0" href={links.notices}>
          Event announcements
        </Action>
      </div>
      <div className={group}>
        <p className={label}>Upcoming</p>
        <div>
          {upcoming.length ? (
            upcoming.map((e) => (
              <EventRow key={e.title + e.start} event={e} today={today} />
            ))
          ) : (
            <p className={`${prose} text-prose`}>
              No upcoming events are listed at present. New dates appear in the
              institute’s announcements.
            </p>
          )}
        </div>
      </div>
      {previous.length > 0 && (
        <div className={`${group} mt-10`}>
          <p className={label}>Previous</p>
          <div>
            {previous.map((e) => (
              <EventRow key={e.title + e.start} event={e} today={today} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
