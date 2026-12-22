import { formatDate } from "@/utils/formatDate";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
import { ArrowUpRight } from "lucide-react";
export function LatestAnnouncements({ announcements }: Pick<Home, "announcements">) {
  return announcements.length ? (
    <section className="wrap space row notices">
      <div>
        <h2>Latest updates</h2>
        <Action href={links.notices}>All announcements</Action>
      </div>
      <ul>
        {announcements.map((n) => (
          <li key={n.url + n.date}>
            <a href={n.url}>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <span>{n.title}</span>
              <ArrowUpRight size={18} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
}
