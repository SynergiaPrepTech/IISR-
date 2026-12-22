import Image from "next/image";
import { site } from "@/config/site.config";
export function Logo() {
  return (
    <a className="identity" href="#top">
      <Image src={site.logo} alt="" width={76} height={76} preload />
      {site.name}
    </a>
  );
}
