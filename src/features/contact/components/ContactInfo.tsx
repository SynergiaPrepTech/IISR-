import { link, prose, title } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { OfficeAddress } from "./OfficeAddress";
const block = "border-t border-rule py-[22px]";
const subheading = `${title} mb-2 text-[1.35rem]`;
const detail = `${link} flex min-h-11 w-fit items-center font-[550] underline decoration-institute-primary`;
export function ContactInfo() {
  return (
    <div>
      <div className="border-institute-primary border-t-2 py-[22px]">
        <h3 className={subheading}>Office</h3>
        <OfficeAddress />
      </div>
      <div className={block}>
        <h3 className={subheading}>Email</h3>
        <a className={detail} href={"mailto:" + site.email}>
          {site.email}
        </a>
        <a className={detail} href={"mailto:" + site.research}>
          {site.research}
        </a>
      </div>
      <div className={block}>
        <h3 className={subheading}>Phone</h3>
        <a className={detail} href={"tel:" + site.phone.replaceAll(" ", "")}>
          {site.phone}
        </a>
      </div>
      <div className={block}>
        <h3 className={subheading}>President &amp; Director (Honorary)</h3>
        <p className={`${prose} text-prose`}>{site.director}</p>
      </div>
    </div>
  );
}
