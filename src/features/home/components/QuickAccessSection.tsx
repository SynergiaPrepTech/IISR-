import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { quick } from "@/config/navigation.config";
import {
  BookOpen,
  FilePenLine,
  LibraryBig,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
export function QuickAccessSection() {
  return (
    <div className="quick" id="updates">
      <StaggerContainer className="wrap">
        {quick.map(([name, url], i) => {
          const Icon = [BookOpen, FilePenLine, LibraryBig, CalendarDays][i];
          return (
            <a href={url} key={name}>
              <Icon size={25} strokeWidth={1.5} />
              {name}
              <ArrowUpRight size={17} />
            </a>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
