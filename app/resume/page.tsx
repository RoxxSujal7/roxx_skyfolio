import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { experience, profile, projects } from "../../content/portfolio";
import { PrintResumeButton } from "./print-button";

const resumeDescription = `Resume of ${profile.name} — Full-Stack & AI Developer. Experience and selected projects.`;

export const metadata: Metadata = {
  title: `Resume — ${profile.name}`,
  description: resumeDescription,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "website",
    title: `Resume — ${profile.name}`,
    description: resumeDescription,
    url: "/resume",
  },
  robots: { index: false, follow: false },
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-toolbar">
        <Link href="/" className="resume-back">← Portfolio</Link>
        <div className="resume-actions">
          <a href="/Sujal-Kumar-Resume.pdf" download className="resume-download-link">Download PDF</a>
          <PrintResumeButton />
        </div>
      </div>

      <article className="resume-sheet">
        <header className="resume-header">
          <h1>{profile.name}</h1>
          <p className="resume-role">Full-Stack &amp; AI Developer</p>
          <p className="resume-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {" · "}
            <a href={profile.github} target="_blank" rel="noreferrer">github.com/RoxxSujal7</a>
            {" · "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/sujalroxx7</a>
          </p>
        </header>

        <section>
          <h2>Experience</h2>
          {experience.map((item) => (
            <div className="resume-item" key={item.place}>
              <div className="resume-row">
                <h3>{item.title}</h3>
                <span>{item.period}</span>
              </div>
              <p className="resume-place">{item.place}</p>
              <p>{item.detail}</p>
              <p className="resume-meta">{item.skills.join(" · ")}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Selected Projects</h2>
          {projects.map((project) => (
            <div className="resume-item" key={project.id}>
              <div className="resume-row">
                <h3>{project.name}</h3>
                <span>{project.category}</span>
              </div>
              {project.role ? <p className="resume-place">{project.role}</p> : null}
              <p>{project.description}</p>
              {project.features?.length ? (
                <ul>
                  {project.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              ) : null}
              <p className="resume-meta">
                {project.links.map((l, i) => (
                  <Fragment key={l.href}>
                    {i > 0 && " · "}
                    <a href={l.href} target="_blank" rel="noreferrer">{l.href}</a>
                  </Fragment>
                ))}
              </p>
            </div>
          ))}
        </section>
      </article>
    </main>
  );
}
