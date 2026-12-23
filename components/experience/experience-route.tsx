import type { CSSProperties } from "react";
import { experience } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons = {
  React: { color: "#087d9a", art: <><ellipse cx="12" cy="12" rx="10.5" ry="4.1" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></> },
  TypeScript: { color: "#2268ad", art: <text x="2" y="17" fill="currentColor" stroke="none" fontSize="16" fontWeight="800" letterSpacing="-1">TS</text> },
  JavaScript: { color: "#a17900", art: <text x="3" y="17" fill="currentColor" stroke="none" fontSize="16" fontWeight="800" letterSpacing="-1">JS</text> },
  Supabase: { color: "#1c8056", art: <path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12z" /> },
  Cloudflare: { color: "#c25a0e", art: <path d="M6.5 17.5h11a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.3A3.5 3.5 0 0 0 6.5 17.5Z" /> },
  IoT: { color: "#087e72", art: <><circle cx="12" cy="12" r="2.2" /><path d="M8.5 8.5a5 5 0 0 0 0 7m7-7a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8m12.8-12.8a9 9 0 0 1 0 12.8" /></> },
  Microcontrollers: { color: "#296b99", art: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" /><rect x="9.5" y="9.5" width="5" height="5" rx=".8" /></> },
};

export function ExperienceRoute() {
  return (
    <section className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Work &amp; study</p>
        <SectionTitle id="experience-title" lines={[{ text: "Experience", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {experience.map(({ period, title, place, detail, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={title}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{place}</p>
                <p className="experience-detail">{detail}</p>
                <ul className="experience-skills" aria-label="Skills">
                  {skills.map((name, skillIndex) => (
                    <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                      <span className="experience-skill">
                        <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {skillIcons[name].art}
                        </svg>
                        <span>{name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
