import { BrandText } from "@/components/shared/branding/BrandText";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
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
      <StaggerContainer list>
        {announcements.map((n) => (
          <div role="listitem" key={n.url + n.date}>
            <a href={n.url}>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <span>
                <BrandText>{n.title}</BrandText>
              </span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        ))}
      </StaggerContainer>
    </section>
  ) : null;
}
