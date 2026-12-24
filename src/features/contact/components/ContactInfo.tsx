import { site } from "@/config/site.config";
import { OfficeAddress } from "./OfficeAddress";
export function ContactInfo() {
  return (
    <div className="contact-info">
      <OfficeAddress />
      <div>
        <h3>Email</h3>
        <a href={"mailto:" + site.email}>{site.email}</a>
        <a href={"mailto:" + site.research}>{site.research}</a>
      </div>
      <div>
        <h3>Phone</h3>
        <a href={"tel:" + site.phone.replaceAll(" ", "")}>{site.phone}</a>
      </div>
      <div>
        <h3>President &amp; Director (Honorary)</h3>
        <p>{site.director}</p>
      </div>
    </div>
  );
}
