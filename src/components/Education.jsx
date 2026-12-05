import { education } from '../data/content';

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-12">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
          05 / Education
        </p>
        <h2
          id="education-heading"
          className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          Academic Background
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((entry) => (
          <article
            key={entry.program}
            data-reveal
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface-card p-6"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-ink-subtle">
                {entry.years}
              </span>
              <h3 className="mt-2 text-xl font-bold text-ink">{entry.program}</h3>
              <p className="mt-1 text-base text-ink-muted">{entry.institution}</p>
            </div>
            <div className="mt-6 border-t border-line pt-4 text-sm font-mono text-ink">
              CGPA: <span className="font-semibold">{entry.cgpa}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
