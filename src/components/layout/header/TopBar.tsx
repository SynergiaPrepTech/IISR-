import { Phone, Mail, ArrowUpRight } from "lucide-react";
import { links, site } from "@/config/site.config";
export function TopBar() {
  return (
    <div className="utility">
      <div className="wrap line">
        <a href={"mailto:" + site.email}>
          <Mail size={15} />
          {site.email}
        </a>
        <a href={"tel:" + site.phone.replaceAll(" ", "")}>
          <Phone size={14} />
          {site.phone}
        </a>
        <a href={links.notices}>Announcements</a>
        <a href={links.journal}>
          IISRR Journal <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
