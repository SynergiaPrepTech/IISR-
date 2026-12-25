import { BrandText } from "@/components/shared/branding/BrandText";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Logo } from "@/components/shared/branding/Logo";
import { InstituteName } from "@/components/shared/branding/InstituteName";
import { site } from "@/config/site.config";
import { footer } from "@/config/navigation.config";
export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <StaggerContainer className="columns">
          <div>
            <Logo />
            <address>
              {site.address}
              <a href={"mailto:" + site.email}>{site.email}</a>
              <a href={"mailto:" + site.research}>{site.research}</a>
              <a href={"tel:" + site.phone.replaceAll(" ", "")}>{site.phone}</a>
            </address>
          </div>
          {footer.map(([label, list]) => (
            <div key={label}>
              <h2>{label}</h2>
              {list.map(([name, url]) => (
                <a href={url} key={name}>
                  <BrandText>{name}</BrandText>
                </a>
              ))}
            </div>
          ))}
        </StaggerContainer>
        <div className="legal line">
          <span>
            © <InstituteName />
          </span>
          <span>{site.registration}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
