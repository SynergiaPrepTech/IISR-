import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { links, site } from "@/config/site.config";
export function TopBar() {
  return (
    <div className="utility">
      <div className="wrap line">
        <a href={links.current}>
          Read the current journal issue <ArrowUpRight size={15} aria-hidden />
        </a>
        <a href={links.guide}>Author Guidelines</a>
        <a href={links.notices}>Announcements</a>
        <a href={"mailto:" + site.email}>
          <Mail size={14} aria-hidden />
          {site.email}
        </a>
        <a href={"tel:" + site.phone.replaceAll(" ", "")}>
          <Phone size={14} aria-hidden />
          {site.phone}
        </a>
      </div>
    </div>
  );
}
