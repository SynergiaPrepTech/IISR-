import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import {
  bleedRight,
  bleedText,
  display,
  lede,
  note,
  prose,
  ruled,
  split,
} from "@/components/shared/styles";
import { links } from "@/config/site.config";
export function ContactIntro() {
  return (
    <section className="bg-ivory">
      <div className={`${split} ${bleedRight} py-section grid-cols-[1.1fr_1fr]`}>
        <div className={bleedText}>
          <h1 className={`${display} ${ruled} mb-6`}>Contact the institute</h1>
          <p className={lede}>
            Write to us about research, the journal, conferences, training or community
            programmes.
          </p>
          <p className={`${prose} text-prose mt-3.5`}>
            Preparing a manuscript? The author guidelines explain how to submit it.
          </p>
          <Action className="mt-3.5" href={links.guide}>
            Author guidelines
          </Action>
        </div>
        <figure>
          <ImageReveal>
            <Image
              src="/images/workshops/007.webp"
              width={1221}
              height={652}
              sizes="(max-width: 700px) 100vw, 52vw"
              alt="The workshop audience in the wood-panelled hall"
              className="aspect-[1.7]"
              preload
            />
          </ImageReveal>
          <figcaption
            className={`${note} ${bleedText} max-phone:pb-6 mt-2.5 text-balance`}
          >
            Vidyasagar Hall, the Asiatic Society, Kolkata
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
