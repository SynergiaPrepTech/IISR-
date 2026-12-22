import { Navbar } from "./Navbar";
import { Logo } from "@/components/shared/branding/Logo";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
import { BookOpen } from "lucide-react";
export function Header() {
  return (
    <header>
      <div className="wrap mast">
        <Logo />
        <div className="resources line">
          <a href={links.current}>
            <BookOpen size={19} />
            Journal issues
          </a>
          <Action href={links.guide} variant="solid">
            Author Guidelines
          </Action>
        </div>
        <Navbar />
      </div>
    </header>
  );
}
