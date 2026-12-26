import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Navbar } from "./Navbar";
import { Logo } from "@/components/shared/branding/Logo";
export function Header() {
  return (
    <header className="border-accent-dark bg-institute-primary scroll-driven:animate-lift-header scroll-driven:[animation-range:0_160px] scroll-driven:[animation-timeline:scroll()] sticky top-0 z-10 border-b-2">
      <div className="max-phone:gap-2 mx-auto flex min-h-[calc(var(--masthead)-2px)] w-[min(92%,1500px)] items-center justify-between gap-8">
        <Logo place="masthead" />
        <Navbar />
      </div>
      <ScrollProgress />
    </header>
  );
}
