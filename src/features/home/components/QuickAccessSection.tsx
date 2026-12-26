import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { linkArrow, quietLink, serif, wrap } from "@/components/shared/styles";
import { quick } from "@/config/navigation.config";
import {
  BookOpen,
  FilePenLine,
  LibraryBig,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
const item = [
  quietLink,
  serif,
  "group/link flex items-center gap-3.5 border-r border-institute-primary px-[2vw] py-[26px] text-[clamp(1.05rem,1.5vw,1.45rem)] leading-[1.1] font-[570]",
  "first:pl-0 last:border-0 last:pr-0 hover:text-text-primary max-laptop:gap-2",
  "max-tablet:px-5 max-tablet:py-[18px] max-tablet:odd:pl-0 max-tablet:even:border-r-0 max-tablet:even:pr-0 max-tablet:nth-[-n+2]:border-b",
  "max-phone:gap-1.5 max-phone:text-base max-phone:tracking-[-0.015em]",
].join(" ");
export function QuickAccessSection() {
  return (
    <div
      className="border-institute-primary bg-soft-cream scroll-mt-(--masthead) border-b"
      id="updates"
    >
      <StaggerContainer
        className={`${wrap} max-tablet:grid-cols-[1fr_1fr] grid grid-cols-[1fr_1.12fr_1.33fr_1fr]`}
      >
        {quick.map(([name, url], i) => {
          const Icon = [BookOpen, FilePenLine, LibraryBig, CalendarDays][i];
          return (
            <a className={item} href={url} key={name}>
              <Icon size={25} strokeWidth={1.5} className="max-laptop:hidden" />
              {name}
              <ArrowUpRight size={17} className={`${linkArrow} ml-auto`} />
            </a>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
