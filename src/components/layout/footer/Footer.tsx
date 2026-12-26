import { BrandText } from "@/components/shared/branding/BrandText";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Logo } from "@/components/shared/branding/Logo";
import { InstituteName } from "@/components/shared/branding/InstituteName";
import { line, link, serif, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { footer } from "@/config/navigation.config";
const item = `${link} block w-fit py-1.5 decoration-institute-primary hover:text-primary-light`;
export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-text-primary text-surface scroll-mt-(--masthead) pt-[clamp(3.5rem,6vw,5.5rem)] pb-[26px] [--focus-gap:transparent] [--focus-ring:var(--color-primary-light)]"
    >
      <div className={wrap}>
        <StaggerContainer className="max-laptop:grid-cols-[1fr_1fr] max-laptop:gap-9 grid grid-cols-[2fr_1fr_1fr_1fr] gap-[4%] text-[0.94rem] max-[481px]:grid-cols-[1fr]">
          <div>
            <Logo place="footer" />
            <address className="mt-5 max-w-[33ch] not-italic">
              {site.address}
              <a className={item} href={"mailto:" + site.email}>
                {site.email}
              </a>
              <a className={item} href={"mailto:" + site.research}>
                {site.research}
              </a>
              <a className={item} href={"tel:" + site.phone.replaceAll(" ", "")}>
                {site.phone}
              </a>
            </address>
          </div>
          {footer.map(([label, list]) => (
            <div key={label}>
              <h2
                className={`${serif} text-primary-light mb-3.5 text-[1.35rem] leading-[1.1] font-[550]`}
              >
                {label}
              </h2>
              {list.map(([name, url]) => (
                <a className={item} href={url} key={name}>
                  <BrandText>{name}</BrandText>
                </a>
              ))}
            </div>
          ))}
        </StaggerContainer>
        <div
          className={`${line} border-institute-primary mt-12 flex-wrap justify-between gap-[0.65rem] border-t pt-5 text-[0.82rem]`}
        >
          <span>
            © <InstituteName className="text-[1.18em] leading-none" />
          </span>
          <span>{site.registration}</span>
          <a className={`${link} flex min-h-6 items-center`} href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
