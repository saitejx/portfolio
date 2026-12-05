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
        <div className="relative rounded-2xl rounded-tl-none border border-white/15 bg-[#111111] pt-14 transition-colors group-hover:border-white/30">
          {/* 3 peeking document sheets tucked inside behind the translucent front pocket */}
          <div className="pointer-events-none absolute inset-x-3 top-1 z-0 flex justify-center">
            <div
              className={`absolute left-2 top-1 w-[62%] rounded-xl border border-white/15 bg-[#1e1e1e] px-3 py-5 text-[10px] font-mono text-ink-subtle shadow-lg transition-all duration-300 ${
                expanded
                  ? '-translate-x-2 -translate-y-7 -rotate-6 border-white/30'
                  : 'group-hover:-translate-x-2 group-hover:-translate-y-6 group-hover:-rotate-6 group-hover:border-white/30'
              }`}
            >
              {project.stack.slice(0, 2).join(' · ')}
            </div>
            <div
              className={`absolute right-2 top-0 w-[64%] rounded-xl border border-white/25 bg-[#e8e8e8] px-3 py-5 text-[10px] font-mono font-semibold text-neutral-900 shadow-lg transition-all duration-300 ${
                expanded
                  ? 'translate-x-2 -translate-y-8 rotate-6'
                  : 'group-hover:translate-x-2 group-hover:-translate-y-7 group-hover:rotate-6'
              }`}
            >
              {project.stack[project.stack.length - 1]}
            </div>
            <div
              className={`relative z-[1] mt-3 w-[88%] rounded-xl border border-white/20 bg-[#222222] px-3.5 py-5 text-[11px] text-ink-muted shadow-xl transition-all duration-300 ${
                expanded
                  ? '-translate-y-4 rotate-1 border-white/40 text-ink'
                  : 'group-hover:-translate-y-3 group-hover:rotate-1 group-hover:border-white/40 group-hover:text-ink'
              }`}
            >
              <span className="line-clamp-1">{project.highlights[0]}</span>
            </div>
          </div>

          {/* Translucent frosted-glass front folder pocket */}
          <div className="relative z-10 flex min-h-[126px] items-end justify-between gap-4 overflow-hidden rounded-2xl border-t border-white/25 bg-[#121212]/65 p-5 backdrop-blur-md transition-all duration-300 group-hover:border-white/40 group-hover:bg-[#161616]/60">
            {/* Subtle top glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.1] via-white/[0.02] to-transparent"
            />
            <h3 className="relative z-10 text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
              {project.title}
            </h3>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${project.title} on GitHub`}
              className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-bold text-surface transition-transform duration-300 group-hover:scale-105"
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
