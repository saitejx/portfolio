import { useEffect, useState } from 'react';
import { achievements, experience } from '../data/content';

export default function Experience() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-12">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
          04 / Experience &amp; Open Source
        </p>
        <h2
          id="experience-heading"
          className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          Experience &amp; Achievements
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Experience column */}
        <div className="space-y-6 lg:col-span-5">
          <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-ink-subtle">
            Experience
          </h3>
          {experience.map((item) => (
            <article
              key={`${item.role}-${item.org}`}
              data-reveal
              className="rounded-2xl border border-line bg-surface-card p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-lg font-bold text-ink">{item.role}</h4>
                <span className="text-xs font-mono text-ink-subtle">{item.dates}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-ink-muted">{item.org}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Achievements & Open Source column */}
        <div className="space-y-6 lg:col-span-7">
          <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-ink-subtle">
            Open Source &amp; Competition Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((item) => (
              <article
                key={item.title}
                data-reveal
                className="rounded-2xl border border-line bg-surface-card p-6 transition-colors hover:border-line-strong"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-lg font-bold text-ink">{item.title}</h4>
                  {item.date && (
                    <span className="text-xs font-mono text-ink-subtle">{item.date}</span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>

                {(item.certificate || item.verifyUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {item.certificate && (
                      <>
                        <button
                          type="button"
                          onClick={() => setActiveCert(item)}
                          className="rounded-full border border-line-strong px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                        >
                          View {item.certificateLabel || 'Certificate'}
                        </button>
                        <a
                          href={item.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                        >
                          Open image ↗
                        </a>
                      </>
                    )}
                    {item.verifyUrl && (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-ink underline-offset-4 hover:underline"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate preview modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-line-strong bg-surface-elevated p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 id="cert-modal-title" className="text-base font-bold text-ink sm:text-lg">
                {activeCert.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="rounded-full border border-line-strong px-3.5 py-1 text-xs font-semibold text-ink hover:bg-ink hover:text-surface"
              >
                Close
              </button>
            </div>
            <img
              src={activeCert.certificate}
              alt={`${activeCert.title} certificate`}
              className="mx-auto max-h-[72vh] w-auto rounded-lg border border-line object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
