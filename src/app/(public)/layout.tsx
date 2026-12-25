import { oldEnglish, serif, sans } from "@/config/fonts.config";
import { Header } from "@/components/layout/header/Header";
import { TopBar } from "@/components/layout/header/TopBar";
import { Footer } from "@/components/layout/footer/Footer";
import "./homepage.css";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className={
        sans.variable + " " + serif.variable + " " + oldEnglish.variable + " institute"
      }
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
