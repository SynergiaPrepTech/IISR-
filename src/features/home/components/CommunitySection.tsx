import Image from "next/image";
import { Action } from "@/components/shared/CallToAction";
import { official } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function CommunitySection({ activities }: Pick<Home, "activities">) {
  return (
    <section id="activities" className="wrap space">
      <div className="line heading">
        <h2>In the community</h2>
        <Action href={official("activites")}>All activities</Action>
      </div>
      <p>
        From low-cost teaching aids for science teachers to environmental awareness
        programmes for students, IISRR connects classroom learning with local concerns.
      </p>
      <div className="stories">
        {activities.map((a) => (
          <figure key={a.src}>
            <Image
              src={a.src}
              alt={a.alt}
              width={1120}
              height={400}
              sizes="(max-width:700px) 95vw, 55vw"
            />
            <figcaption>{a.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
