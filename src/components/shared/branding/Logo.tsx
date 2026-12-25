import Image from "next/image";
import { InstituteName } from "./InstituteName";
import { home, site } from "@/config/site.config";
export function Logo() {
  return (
    <a className="identity" href={home}>
      <Image src={site.logo} alt="" width={76} height={76} preload />
      <InstituteName />
    </a>
  );
}
