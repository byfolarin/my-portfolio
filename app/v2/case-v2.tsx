"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { projects, type Project } from "../projects/projects";
import { ProjectMedia } from "../projects/showcase";
import { OPEN_SLUGS } from "./work-index";

// V2's project page, after the Framer case study the owner picked: one narrow
// column, the company and years over the title, a note card, the hero on the
// project's colour, then plain labelled sections with the screens between
// them, and Previous / Next at the end. Previous / Next only step through the
// projects V2 lets people open.

function DohaTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Qatar",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
    const first = requestAnimationFrame(() => setTime(format()));
    const timer = window.setInterval(() => setTime(format()), 15000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(timer);
    };
  }, []);
  return <time>{time}</time>;
}

function Shot({ src, label }: { src: string; label: string }) {
  return (
    <figure className="cs2-shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} loading="lazy" />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function neighbours(slug: string) {
  const open = OPEN_SLUGS.map((s) => projects.find((p) => p.slug === s)).filter(
    (p): p is Project => Boolean(p),
  );
  if (open.length === 0) return { prev: undefined, next: undefined };
  const at = open.findIndex((p) => p.slug === slug);
  if (at === -1) return { prev: open[open.length - 1], next: open[0] };
  if (open.length === 1) return { prev: undefined, next: undefined };
  return {
    prev: open[(at - 1 + open.length) % open.length],
    next: open[(at + 1) % open.length],
  };
}

export default function CaseV2({ project }: { project: Project }) {
  const sections = project.sections ?? [{ label: "Overview", body: project.description }];
  const gallery = project.gallery ?? [];
  const { prev, next } = neighbours(project.slug);
  const years = project.period.replace(/\s*—\s*/, "–");

  return (
    <div className="cs2" style={{ "--tint": project.tint } as React.CSSProperties}>
      <header className="cs2-top">
        <Link href="/">Back</Link>
        <span>
          Doha <DohaTime />
        </span>
      </header>

      <article className="cs2-col">
        <div className="cs2-eyebrow">
          <p>
            {project.name} <span>{years}</span>
          </p>
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              Visit website
            </a>
          )}
        </div>
        <h1>{project.tagline ?? project.name}</h1>

        {project.metric && project.metric !== project.tagline && (
          <aside className="cs2-note">
            <div>
              <p>{project.metric}</p>
              <span>{project.industry}</span>
            </div>
            {project.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.image} alt="" aria-hidden />
            )}
          </aside>
        )}

        <hr />

        <figure className="cs2-hero" data-empty={!project.image && !project.video ? true : undefined}>
          <ProjectMedia project={project} />
        </figure>

        <section className="cs2-block">
          <h2>Skills</h2>
          <p>{project.topics.join(" / ")}</p>
        </section>
        <section className="cs2-block">
          <h2>My role</h2>
          <p>
            {project.role}, {years}. {project.description}
          </p>
        </section>

        {sections.map((section, i) => (
          <div key={section.label} className="cs2-part">
            {i === 0 && <hr />}
            <section className="cs2-block">
              <h2>{section.label}</h2>
              {section.title && <p className="cs2-lead">{section.title}</p>}
              <p>{section.body}</p>
            </section>
            {gallery[i] && <Shot {...gallery[i]} />}
          </div>
        ))}

        {/* screens left over once the sections run out */}
        {gallery.slice(sections.length).map((shot) => (
          <Shot key={shot.src} {...shot} />
        ))}

        <hr />

        <nav className="cs2-pager" aria-label="More work">
          {prev ? (
            <Link href={`/work/${prev.slug}`} data-dir="prev">
              <span aria-hidden>←</span>
              <span>
                <small>Previous</small>
                {prev.name}
              </span>
            </Link>
          ) : (
            <span data-dir="prev" data-off>
              <span aria-hidden>←</span>
              <span>
                <small>Previous</small>—
              </span>
            </span>
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} data-dir="next">
              <span>
                <small>Next</small>
                {next.name}
              </span>
              <span aria-hidden>→</span>
            </Link>
          ) : (
            <span data-dir="next" data-off>
              <span>
                <small>Next</small>—
              </span>
              <span aria-hidden>→</span>
            </span>
          )}
        </nav>
      </article>

      <footer className="cs2-foot">
        <span>Folarin Folarin © 2026</span>
        <span>
          Doha, Qatar <DohaTime />
        </span>
      </footer>
    </div>
  );
}
