import { skills } from '../data/content';

export default function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-12">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
          02 / Tech Stack
        </p>
        <h2
          id="stack-heading"
          className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          Tools &amp; Disciplines
        </h2>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
          skills.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
        }`}
      >
        {skills.map((group) => (
          <div
            key={group.group}
            data-reveal
            className="rounded-2xl border border-line bg-surface-card p-6 transition-colors hover:border-line-strong"
          >
            <h3 className="text-sm font-mono uppercase tracking-[0.16em] text-ink-muted">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
