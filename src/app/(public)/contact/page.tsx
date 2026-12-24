import type { Metadata } from "next";
import { site } from "@/config/site.config";
import { FadeUp } from "@/components/animations/FadeUp";
import { ContactInfo } from "@/features/contact/components/ContactInfo";
import { ContactIntro } from "@/features/contact/components/ContactIntro";
import { ContactForm } from "@/features/contact/forms/ContactForm";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import "./contact.css";
const title = "Contact | " + site.name + " (IISRR)";
const description =
  "Write to IISRR in Kolkata about research, the journal, conferences, training or community programmes.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
export default function Contact() {
  return (
    <>
      <ContactIntro />
      <section className="wrap space row contact-main">
        <div>
          <h2>Get in touch</h2>
          <ContactInfo />
        </div>
        <div>
          <h2 id="contact-form-title">Send a message</h2>
          <ContactForm />
        </div>
      </section>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
