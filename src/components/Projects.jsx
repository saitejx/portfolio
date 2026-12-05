import { useState } from 'react';
import { projects } from '../data/content';

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      data-reveal
      onClick={() => setExpanded((prev) => !prev)}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-line bg-surface-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-line-strong hover:bg-surface-elevated"
    >
      <div>
        {project.image && (
          <div className="mb-5 overflow-hidden rounded-xl border border-line">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={640}
              height={360}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </div>
        )}

        <h3 className="text-xl font-bold tracking-tight text-ink">{project.title}</h3>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 text-xs font-mono text-ink-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

        {/* Highlight bullets revealed on hover, focus-within, or tap (FR-PRJ-03) */}
        <div
          className={`grid transition-all duration-300 ${
            expanded
              ? 'mt-5 grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0 group-hover:mt-5 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:mt-5 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100'
          }`}
        >
          <ul className="overflow-hidden space-y-2 border-t border-line pt-4 text-sm text-ink-muted">
            {project.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            GitHub ↗
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Live Demo ↗
            </a>
          )}
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="text-xs font-mono uppercase tracking-wider text-ink-subtle hover:text-ink"
        >
          {expanded ? 'Hide details' : 'Details'}
        </button>
      </div>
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
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            03 / Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Selected Work
          </h2>
        </div>
        <p className="text-sm text-ink-subtle">Hover or tap a card for implementation highlights.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
