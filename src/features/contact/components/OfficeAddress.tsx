import { Action } from "@/components/shared/CallToAction";
import { prose } from "@/components/shared/styles";
import { site } from "@/config/site.config";
export function OfficeAddress() {
  return (
    <>
      <p className={`${prose} text-prose`}>{site.address}</p>
      <Action
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(site.address)
        }
      >
        Find us on Google Maps
      </Action>
    </>
  );
}
