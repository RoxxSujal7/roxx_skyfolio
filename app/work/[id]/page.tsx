import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../content/portfolio";
import { Icon } from "../../../components/shared/icon";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return projects.filter((p) => p.caseStudy).map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id && p.caseStudy);
  if (!project) return {};

  const path = `/work/${project.id}`;
  const title = `${project.name} — Case Study | Sujal Kumar`;
  const description = project.caseStudy!.overview;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title,
      description,
      url: path,
    },
    robots: { index: false, follow: false },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  const study = project?.caseStudy;
  if (!project || !study) notFound();

  return (
    <main className="case-page">
      <div className="case-shell">
        <nav className="case-nav" aria-label="Case study navigation">
          <Link href="/#work" className="case-back">← Selected work</Link>
          <Link href="/resume" className="case-back">Resume</Link>
        </nav>

        <article className="case-card" data-color={project.color}>
          <header className="case-header">
            <p className="postcard-category">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="case-lead">{study.overview}</p>
            <div className="case-links">
              {project.links.map(({ label, href }) => (
                <a href={href} key={href} target="_blank" rel="noreferrer">
                  {label} <Icon name="diagonal" />
                </a>
              ))}
            </div>
          </header>

          <div className="case-media">
            <Image
              {...project.image}
              alt={project.image.alt}
              sizes="(max-width: 760px) calc(100vw - 32px), 860px"
              preload
            />
          </div>

          <div className="case-body">
            <section>
              <h2>Problem</h2>
              <p>{study.problem}</p>
            </section>

            <section>
              <h2>My Role</h2>
              <p>{study.roleDetail}</p>
            </section>

            <section>
              <h2>Features</h2>
              <ul>
                {study.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Architecture and Data Flow</h2>
              <p>{study.architecture}</p>
            </section>

            <section>
              <h2>Tech Stack</h2>
              <ul className="case-stack">
                {study.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Key Decisions</h2>
              <ul>
                {study.keyDecisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Current Status</h2>
              <p>{study.status}</p>
            </section>

            <section>
              <h2>Live and Source Links</h2>
              <div className="case-links">
                {project.links.map(({ label, href }) => (
                  <a href={href} key={href} target="_blank" rel="noreferrer">
                    {label} <Icon name="diagonal" />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
