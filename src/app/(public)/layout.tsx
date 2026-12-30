import { oldEnglish, serif, sans } from "@/config/fonts.config";
import { Header } from "@/components/layout/header/Header";
import { TopBar } from "@/components/layout/header/TopBar";
import { Footer } from "@/components/layout/footer/Footer";
import { link } from "@/components/shared/styles";
const page = [
  // The bar and masthead are built to these heights, so the hero can fill what is left.
  "[--bar:2.25rem] [--masthead:5.25rem] max-tablet:[--masthead:4.5rem]",
  "bg-surface font-dm text-base/[1.55] font-normal wrap-break-word text-text-primary",
  "selection:bg-primary-light selection:text-text-primary",
  "[&_section]:scroll-mt-(--masthead) [&_svg]:shrink-0",
  // Dark and orange regions change these two colours to keep the focus ring visible.
  "[--focus-gap:var(--color-surface)] [--focus-ring:var(--color-text-primary)]",
  "**:focus-visible:shadow-[0_0_0_3px_var(--focus-gap)] **:focus-visible:outline-3 **:focus-visible:outline-offset-3 **:focus-visible:outline-(color:--focus-ring)",
  // The first headline waits for the opening sequence.
  "has-[#opening:not([hidden])]:[--opening:2.3s]",
  "motion-reduce:**:animate-none! motion-reduce:**:transition-none! motion-reduce:[&_*::after]:animate-none! motion-reduce:[&_*::after]:transition-none!",
].join(" ");

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className={`${sans.variable} ${serif.variable} ${oldEnglish.variable} ${page}`}
    >
      <a
        href="#main"
        className={`${link} bg-surface fixed -top-32 left-4 z-20 p-3.5 focus:top-4`}
      >
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1} className="scroll-mt-(--masthead) focus:outline-0!">
        {children}
      </main>
      <Footer />
    </div>
  );
}
