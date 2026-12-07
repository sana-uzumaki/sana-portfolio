import HeroFluidBackground from "./HeroFluidBackground.jsx";
import { heroContent } from "../content/hero.js";
import { siteContent } from "../content/site.js";

export default function Hero() {
  return (
    <section
      id="home"
      data-active="false"
      className="full-section portfolio-hero">
      <div className="portfolio-hero-art" aria-hidden="true">
        <HeroFluidBackground />
      </div>

      <div className="portfolio-hero-layout">
        <div className="portfolio-hero-copy">
          <div
            className="reveal hero-kicker font-mono text-mono-sm tracking-wider uppercase"
            style={{ "--stagger": "0ms" }}>
            {heroContent.sectionLabel}
          </div>

          <h1
            className="reveal font-display hero-headline text-balance"
            style={{ "--stagger": "60ms" }}>
            {heroContent.title}
          </h1>
          <p
            className="portfolio-hero-description reveal font-body text-pretty"
            style={{ "--stagger": "120ms" }}>
            {heroContent.description}
          </p>
        </div>

        <div className="portfolio-hero-footer">
          <div className="portfolio-hero-summary reveal">
            <div className="portfolio-hero-stat font-mono">
              <span
                className="count-up"
                data-target={heroContent.leetcodeProblemsSolved}
                data-suffix="+">
                {`${heroContent.leetcodeProblemsSolved}+`}
              </span>
              <span>{heroContent.leetcodeLabel}</span>
            </div>
          </div>

          <div className="portfolio-hero-actions reveal">
            <a
              href={heroContent.projectsButtonHref}
              className="portfolio-hero-primary font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
              <span>{heroContent.projectsButtonText}</span>
              <span className="portfolio-hero-arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a
              href={siteContent.resumeHref}
              download
              className="portfolio-hero-secondary font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
              {siteContent.resumeLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
