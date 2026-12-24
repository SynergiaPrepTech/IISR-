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
import { PageTransition } from "@/components/animations/PageTransition";
import { FadeUp } from "@/components/animations/FadeUp";
import { getHomePageData } from "@/features/home/services/home.service";
import { ConferenceList } from "@/features/conferences/components/ConferenceList";
import { WorkshopList } from "@/features/workshops/components/WorkshopList";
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
  const today = kolkataDate(new Date());
  const isTraining = (e: { category: string }) => /workshop|training/i.test(e.category);
  // The last activity photograph illustrates the research section when there is one to spare.
  const activities =
    data.activities.length > 1 ? data.activities.slice(0, -1) : data.activities;
  const fieldwork = data.activities.length > 1 ? data.activities.at(-1) : undefined;
  return (
    <>
      <HeroSection slides={data.slides} />
      <QuickAccessSection />
      <LatestAnnouncements announcements={data.announcements} />
      <FadeUp>
        <AboutSection about={data.about} />
      </FadeUp>
      <LatestResearch articles={data.articles} photo={fieldwork} />
      <FadeUp>
        <FeaturedJournal journal={data.journal} />
      </FadeUp>
      <FadeUp>
        <ConferenceList
          events={data.events.filter((e) => !isTraining(e))}
          today={today}
        />
      </FadeUp>
      <FadeUp>
        <WorkshopList events={data.events.filter(isTraining)} today={today} />
      </FadeUp>
      <FadeUp>
        <CommunitySection activities={activities} />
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
      <PageTransition />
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
