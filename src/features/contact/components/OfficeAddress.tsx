import { Action } from "@/components/shared/CallToAction";
import { site } from "@/config/site.config";
export function OfficeAddress() {
  return (
    <div>
      <h3>Office</h3>
      <p>{site.address}</p>
      <Action
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(site.address)
        }
      >
        Find us on Google Maps
      </Action>
    </div>
  );
}
