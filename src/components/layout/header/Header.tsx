import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Navbar } from "./Navbar";
import { Logo } from "@/components/shared/branding/Logo";
export function Header() {
  return (
    <header>
      <div className="wrap mast">
        <Logo />
        <Navbar />
      </div>
      <ScrollProgress />
    </header>
  );
}
