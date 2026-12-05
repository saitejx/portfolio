import { useState } from 'react';
import { profile, projects } from '../data/content';

function ProjectFolder({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article data-reveal className="group flex flex-col">
      {/* Interactive Folder Card */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExpanded((prev) => !prev);
          }
        }}
        className="relative mt-6 cursor-pointer pt-6 focus-visible:outline-ink"
      >
        {/* Folder top tab */}
        <div className="h-4 w-28 rounded-t-xl border border-b-0 border-line-strong bg-[#191919] transition-colors group-hover:border-ink/40" />

        {/* Back folder shell */}
        <div className="relative rounded-2xl rounded-tl-none border border-line-strong bg-[#121212] pt-14 transition-colors group-hover:border-ink/40">
          {/* Peeking document sheets inside folder (fan out on hover/expand) */}
          <div className="pointer-events-none absolute inset-x-4 top-2 z-0 flex flex-col items-center">
            <div
              className={`w-[88%] rounded-lg border border-line bg-[#1c1c1c] px-3 py-2 text-[10px] font-mono text-ink-subtle transition-all duration-300 ${
                expanded
                  ? '-translate-y-7 -rotate-3 border-ink/30'
                  : 'group-hover:-translate-y-6 group-hover:-rotate-3 group-hover:border-ink/30'
              }`}
            >
              {project.stack.slice(0, 3).join(' · ')}
            </div>
            <div
              className={`-mt-4 w-[94%] rounded-lg border border-line-strong bg-[#202020] px-3 py-2.5 text-[11px] text-ink-muted shadow-md transition-all duration-300 ${
                expanded
                  ? '-translate-y-4 rotate-2 border-ink/40 text-ink'
                  : 'group-hover:-translate-y-3 group-hover:rotate-2 group-hover:border-ink/40 group-hover:text-ink'
              }`}
            >
              <span className="line-clamp-1">{project.highlights[0]}</span>
            </div>
          </div>

          {/* Front folder pocket */}
          <div className="relative z-10 flex min-h-[124px] items-end justify-between gap-4 rounded-2xl border-t border-line-strong bg-[#151515]/95 p-5 backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#191919]">
            <h3 className="text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
              {project.title}
            </h3>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${project.title} on GitHub`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-bold text-surface transition-transform duration-300 group-hover:scale-105"
            >
              ↗
            </a>
          </div>
        </div>
      </div>

      {/* Caption row below folder */}
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted">{project.summary}</p>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="shrink-0 text-xs font-semibold text-ink underline-offset-4 hover:underline"
        >
          {expanded ? 'Close ×' : 'View details ↗'}
        </button>
      </div>

      {/* Optional screenshot & demo + expanded highlights (FR-PRJ-02, FR-PRJ-03) */}
      {expanded && (
        <div className="mt-4 space-y-3 rounded-xl border border-line bg-surface-card p-4 text-sm text-ink-muted">
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={640}
              height={360}
              loading="lazy"
              className="aspect-video w-full rounded-lg border border-line object-cover"
            />
          )}

          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line px-2.5 py-0.5 text-[11px] font-mono text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>

          <ul className="space-y-1.5 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">
            {project.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-3 text-xs font-semibold">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline-offset-4 hover:underline"
            >
              GitHub Repository ↗
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            03 / Projects
          </p>
          <h2
            id="projects-heading"
            className="text-4xl font-bold leading-none tracking-tight text-ink sm:text-5xl"
          >
            Featured
            <br />
            Projects
          </h2>
          <p className="mt-4 max-w-md text-sm text-ink-muted">
            Independent projects and technical builds. Open a folder to explore highlights and code.
          </p>
        </div>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
        >
          GitHub ↗
        </a>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectFolder key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
