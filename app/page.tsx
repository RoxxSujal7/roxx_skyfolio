import type { Metadata } from "next";
import { AboutSection } from "../components/about/about-section";
import { ContactFooter } from "../components/contact/contact-footer";
import { FallingCharacter } from "../components/descent/falling-character";
import { ExperienceRoute } from "../components/experience/experience-route";
import { HeroSection } from "../components/hero/hero-section";
import { CommandPalette } from "../components/shared/command-palette";
import { Icon } from "../components/shared/icon";
import { ScrollProgressRail } from "../components/shared/scroll-progress";
import { TextReveals } from "../components/shared/text-reveals";
import { WorkSection } from "../components/work/work-section";
import { profile, siteUrl } from "../content/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: "Full-Stack & AI Developer",
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-home" href="#top" aria-label={`${profile.name}, back to top`}><Icon name="code" /></a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <CommandPalette />
        </nav>
      </header>

      <main id="main">
        <HeroSection />
        <div className="sky-descent">
          <div className="sky-backdrop" aria-hidden="true">
            <div className="sky-clouds sky-clouds-distant">
              <span /><span /><span /><span />
            </div>
            <div className="sky-clouds sky-clouds-near">
              <span /><span /><span /><span />
            </div>
          </div>
          <AboutSection />
          <WorkSection />
          <ExperienceRoute />
        </div>
      </main>

      <ContactFooter />
      <FallingCharacter />
      <ScrollProgressRail />
      <TextReveals />
    </>
  );
}
