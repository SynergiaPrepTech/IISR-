import { Suspense } from "react";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { serif, sans } from "@/config/fonts.config";
import { kolkataDate } from "@/utils/formatDate";
import { Header } from "@/components/layout/header/Header";
import { TopBar } from "@/components/layout/header/TopBar";
import { Footer } from "@/components/layout/footer/Footer";
import { PageLoader } from "@/components/feedback/PageLoader";
import { ErrorState } from "@/components/feedback/ErrorState";
import { FadeUp } from "@/components/animations/FadeUp";
import { getHomePageData } from "@/features/home/services/home.service";
import { ConferenceList } from "@/features/conferences/components/ConferenceList";
import { HeroSection } from "@/features/home/components/HeroSection";
import { QuickAccessSection } from "@/features/home/components/QuickAccessSection";
import { LatestAnnouncements } from "@/features/home/components/LatestAnnouncements";
import { AboutSection } from "@/features/home/components/AboutSection";
import { FeaturedJournal } from "@/features/home/components/FeaturedJournal";
import { LatestResearch } from "@/features/home/components/LatestResearch";
import { CommunitySection } from "@/features/home/components/CommunitySection";
import { GalleryPreview } from "@/features/home/components/GalleryPreview";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import "./homepage.css";
const title = site.name + " (IISRR)";
const description =
  "Explore IISRR’s peer-reviewed journal, multidisciplinary research, conferences and community programmes in Kolkata and beyond.";
export const metadata = {
  title,
  description,
  alternates: { canonical: site.url },
  icons: { icon: site.logo },
  openGraph: {
    title,
    description,
    url: site.url,
    type: "website",
    images: [new URL("/images/workshops/017.jpg", site.url).href],
  },
};
const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: "IISRR",
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: site.address,
  logo: new URL(site.logo, site.url).href,
};
async function Content() {
  await connection();
  const data = await getHomePageData().catch((error) => {
    console.error("Homepage unavailable", error instanceof Error ? error.name : "Error");
    return null;
  });
  if (!data) return <ErrorState />;
  return (
    <>
      <HeroSection about={data.about} slides={data.slides} journal={data.journal} />
      <QuickAccessSection />
      <LatestAnnouncements announcements={data.announcements} />
      <FadeUp>
        <AboutSection about={data.about} />
      </FadeUp>
      <FadeUp>
        <FeaturedJournal journal={data.journal} />
      </FadeUp>
      <LatestResearch articles={data.articles} />
      <FadeUp>
        <ConferenceList events={data.events} today={kolkataDate(new Date())} />
      </FadeUp>
      <FadeUp>
        <CommunitySection activities={data.activities} />
      </FadeUp>
      <FadeUp>
        <GalleryPreview gallery={data.gallery} />
      </FadeUp>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
export default function Home() {
  return (
    <div id="top" className={sans.variable + " " + serif.variable + " institute"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <Content />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
