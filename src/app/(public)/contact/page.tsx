import type { Metadata } from "next";
import { site } from "@/config/site.config";
import { serif, wrap } from "@/components/shared/styles";
import { FadeUp } from "@/components/animations/FadeUp";
import { ContactInfo } from "@/features/contact/components/ContactInfo";
import { ContactIntro } from "@/features/contact/components/ContactIntro";
import { ContactForm } from "@/features/contact/forms/ContactForm";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
const title = "Contact | " + site.name + " (IISRR)";
const description =
  "Write to IISRR in Kolkata about research, the journal, conferences, training or community programmes.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
const subheading = `${serif} mb-7 text-section leading-[1.02] font-normal`;

export default function Contact() {
  return (
    <>
      <ContactIntro />
      <section
        className={`${wrap} py-section max-tablet:grid-cols-[1fr] max-tablet:gap-12 grid grid-cols-[1fr_1.5fr] gap-[7%]`}
      >
        <div>
          <h2 className={subheading}>Get in touch</h2>
          <ContactInfo />
        </div>
        <div>
          <h2 id="contact-form-title" className={subheading}>
            Send a message
          </h2>
          <ContactForm />
        </div>
      </section>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
