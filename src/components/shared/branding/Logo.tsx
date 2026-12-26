import Image from "next/image";
import { InstituteName } from "./InstituteName";
import { quietLink, serif } from "@/components/shared/styles";
import { home, site } from "@/config/site.config";
const places = {
  // As large as the room beside the navigation allows, always on two lines.
  masthead: {
    link: "text-[clamp(1.08rem,1.4vw,1.35rem)] max-phone:text-[clamp(1rem,4.3vw,1.32rem)]",
    name: "max-w-[10.2em] text-[clamp(1.18rem,5.9vw,1.8rem)] wide:text-[clamp(1.35rem,3.1vw-1.02rem,1.9rem)]",
  },
  footer: { link: "max-w-[17.5em] text-[1.3rem]", name: undefined },
};
export function Logo({ place }: { place: keyof typeof places }) {
  return (
    <a
      className={`${quietLink} ${serif} max-phone:gap-2.5 flex items-center gap-3.5 leading-[1.12] font-[650] ${places[place].link}`}
      href={home}
    >
      <Image
        src={site.logo}
        alt=""
        width={76}
        height={76}
        className="max-tablet:w-12 h-auto w-[60px] shrink-0"
        preload
      />
      <InstituteName className={places[place].name} />
    </a>
  );
}
