import { BrandText } from "@/components/shared/branding/BrandText";
import { links } from "@/config/site.config";
import type { Home } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
import { Action } from "@/components/shared/CallToAction";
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
    <article className="event">
      <p className="event-date">
        <time dateTime={e.start}>
          <span className="sr-only">
            {formatDate(e.start)}
            {e.start !== e.end && " to " + formatDate(e.end)}
          </span>
          <b aria-hidden>{days}</b>
          <span aria-hidden>
            {part(start, { month: "short", year: "numeric" })}
            {!sameMonth &&
              " – " + part(end, { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </time>
      </p>
      <div>
        <h3>
          <BrandText>{e.title}</BrandText>
        </h3>
        <p>
          {e.category} · {e.location}
        </p>
      </div>
      <div className="event-action">
        <small>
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
    <section id="events" className="wrap space events">
      <div className="line heading">
        <h2>Conferences and events</h2>
        <Action href={links.notices}>Event announcements</Action>
      </div>
      <div className="event-group">
        <p className="event-label">Upcoming</p>
        <div>
          {upcoming.length ? (
            upcoming.map((e) => (
              <EventRow key={e.title + e.start} event={e} today={today} />
            ))
          ) : (
            <p className="event-empty">
              No upcoming events are listed at present. New dates appear in the
              institute’s announcements.
            </p>
          )}
        </div>
      </div>
      {previous.length > 0 && (
        <div className="event-group">
          <p className="event-label">Previous</p>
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
