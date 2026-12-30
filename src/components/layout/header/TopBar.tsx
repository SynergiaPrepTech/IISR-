import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { AccountLink } from "@/features/auth/components/AccountLink";
import { link, wrap } from "@/components/shared/styles";
import { links, site } from "@/config/site.config";
const item = `${link} min-h-6 items-center gap-[0.65rem] whitespace-nowrap`;
export function TopBar() {
  return (
    <div className="bg-accent-orange text-text-primary font-[550] [--focus-gap:transparent]">
      <div
        className={`${wrap} max-tablet:justify-between max-phone:gap-3 max-phone:text-[0.8rem] flex min-h-(--bar) items-center gap-6.5 text-[0.835rem]`}
      >
        <a className={`${item} flex font-[750]`} href={links.current}>
          Read the current journal issue <ArrowUpRight size={15} aria-hidden />
        </a>
        <a className={`${item} flex max-[375px]:hidden`} href={links.guide}>
          Author Guidelines
        </a>
        <a
          className={`${item} max-tablet:mr-0 max-phone:hidden mr-auto flex`}
          href={links.notices}
        >
          Announcements
        </a>
        <a className={`${item} max-tablet:hidden flex`} href={"mailto:" + site.email}>
          <Mail size={14} aria-hidden />
          {site.email}
        </a>
        <a
          className={`${item} max-tablet:hidden flex`}
          href={"tel:" + site.phone.replaceAll(" ", "")}
        >
          <Phone size={14} aria-hidden />
          {site.phone}
        </a>
        <AccountLink className={`${item} max-phone:hidden flex`} />
      </div>
    </div>
  );
}
