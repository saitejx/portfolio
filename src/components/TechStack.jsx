import { skills } from '../data/content';

const SUBTITLES = {
  Frontend: 'Responsive UI, Component Architecture & Motion',
  'Backend & Data': 'REST APIs, Server Logic & Relational Storage',
  Tools: 'Simulation, EDA, Version Control & Workflows',
  'VLSI & Digital Design': 'RTL Modeling, Functional Verification & Hardware',
};

const HIGHLIGHT_ITEMS = new Set([
  'React',
  'Next.js',
  'Python',
  'Java',
  'PostgreSQL',
  'MATLAB',
  'Mentor Graphics',
  'Git',
  'Verilog HDL',
]);

const STAGGER_CLASSES = ['lg:mt-0', 'lg:mt-12', 'lg:mt-24', 'lg:mt-32'];

export default function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            02 / Tech Stack
          </p>
          <h2
            id="stack-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Tools &amp; Disciplines
          </h2>
        </div>
        <p className="max-w-xs text-xs font-mono text-ink-subtle sm:text-right">
          The stack behind my software and hardware builds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-8">
        {skills.map((group, index) => (
          <div
            key={group.group}
            data-reveal
            className={`border-t border-ink/70 pt-5 ${STAGGER_CLASSES[index % STAGGER_CLASSES.length]}`}
          >
            <h3 className="text-2xl font-bold tracking-tight text-ink">{group.group}</h3>
            {SUBTITLES[group.group] && (
              <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                {SUBTITLES[group.group]}
              </p>
            )}

            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const isHighlighted = HIGHLIGHT_ITEMS.has(item);
                return (
                  <li
                    key={item}
                    className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isHighlighted
                        ? 'border-ink bg-ink font-semibold text-surface'
                        : 'border-line bg-surface-card text-ink hover:border-line-strong'
                    }`}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
