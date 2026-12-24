import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
export function ContactIntro() {
  return (
    <section className="contact-intro">
      <div className="space split">
        <div>
          <h1>Contact the institute</h1>
          <p>
            Write to us about research, the journal, conferences, training or community
            programmes.
          </p>
          <p>Preparing a manuscript? The author guidelines explain how to submit it.</p>
          <Action href={links.guide}>Author guidelines</Action>
        </div>
        <figure>
          <ImageReveal>
            <Image
              src="/images/workshops/007.jpg"
              width={1221}
              height={652}
              sizes="(max-width: 700px) 100vw, 52vw"
              alt="The workshop audience in the wood-panelled hall"
              preload
            />
          </ImageReveal>
          <figcaption>Vidyasagar Hall, the Asiatic Society, Kolkata</figcaption>
        </figure>
      </div>
    </section>
  );
}
