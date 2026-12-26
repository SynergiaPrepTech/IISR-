import { BrandText } from "@/components/shared/branding/BrandText";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { formatDate } from "@/utils/formatDate";
import { Action } from "@/components/shared/CallToAction";
import {
  display,
  linkArrow,
  meta,
  quietLink,
  row,
  wrap,
} from "@/components/shared/styles";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
import { ArrowUpRight } from "lucide-react";
/* On tablets both columns become wrapping lines. */
const column =
  "max-tablet:flex max-tablet:flex-wrap max-tablet:items-center max-tablet:justify-between max-tablet:gap-x-6 max-tablet:gap-y-1";
export function LatestAnnouncements({ announcements }: Pick<Home, "announcements">) {
  return announcements.length ? (
    <section className={`${wrap} ${row} py-section`}>
      <div className={column}>
        <h2 className={`${display} max-tablet:mb-0 mb-3`}>Latest updates</h2>
        <Action href={links.notices}>All announcements</Action>
      </div>
      <StaggerContainer list className={column}>
        {announcements.map((n) => (
          <div role="listitem" key={n.url + n.date} className="group/item">
            <a
              href={n.url}
              className={`${quietLink} group/link border-rule hover:border-institute-primary hover:text-text-primary max-phone:grid-cols-[1fr_auto] max-phone:gap-1.5 max-phone:text-[1rem] grid grid-cols-[132px_1fr_auto] items-baseline gap-[18px] border-b py-[22px] text-[1.08rem] font-[550] group-first/item:pt-1.5`}
            >
              <time dateTime={n.date} className={`${meta} max-phone:col-span-2`}>
                {formatDate(n.date)}
              </time>
              <span>
                <BrandText>{n.title}</BrandText>
              </span>
              <ArrowUpRight
                size={18}
                className={`${linkArrow} text-accent-dark self-center`}
              />
            </a>
          </div>
        ))}
      </StaggerContainer>
    </section>
  ) : null;
}
