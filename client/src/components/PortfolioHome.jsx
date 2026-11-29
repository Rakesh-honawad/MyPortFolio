import SiteHeader from "./SiteHeader";
import StageRail from "./StageRail";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ProjectServices from "./ProjectServices";
import SystemSection from "./SystemSection";
import ResponseSection from "./ResponseSection";

export default function PortfolioHome() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <StageRail />
      <main id="main-content" className="portfolio-main">
        <HeroSection />
        <AboutSection />
        <ProjectServices />
        <SystemSection />
        <ResponseSection />
      </main>
    </div>
  );
}
