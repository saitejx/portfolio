import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, education, experience } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const [activeCert, setActiveCert] = useState(null);
  const wavePathRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  useEffect(() => {
    const pathEl = wavePathRef.current;
    if (!pathEl || reducedMotion) return undefined;

    const length = pathEl.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pathEl,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: pathEl,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  // Combine experience and education into a 4-node chronological wave (newest first)
  const timelineNodes = [
    ...experience.map((item, idx) => ({
      id: `exp-${item.role}`,
      badge: idx === 0 ? 'Latest Role' : 'Open Source',
      dates: item.dates,
      title: item.role,
      org: item.org,
      summary: item.bullets[0],
      extra: item.bullets.slice(1),
    })),
    ...education.map((item) => ({
      id: `edu-${item.program}`,
      badge: 'Education',
      dates: item.years,
      title: item.program,
      org: item.institution,
      summary: `CGPA: ${item.cgpa}`,
      extra: [],
    })),
  ];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            04 / Experience
          </p>
          <h2
            id="experience-heading"
            className="text-4xl font-bold tracking-tight text-ink sm:text-5xl"
          >
            Experience.
          </h2>
        </div>
        <p className="text-xs leading-relaxed text-ink-subtle sm:text-right">
          Current work.
          <br />
          Back to the foundations.
        </p>
      </div>

      {/* Wavy Timeline */}
      <div className="relative">
        {/* Connecting sine-wave SVG on desktop */}
        <svg
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none hidden h-28 w-full lg:block"
        >
          <path
            ref={wavePathRef}
            d="M 150 22 C 275 22, 325 88, 450 88 C 575 88, 625 22, 750 22 C 875 22, 925 88, 1050 88"
            fill="none"
            stroke="#525252"
            strokeWidth="1.5"
          />
        </svg>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:-mt-28 lg:grid-cols-4 lg:gap-6">
          {timelineNodes.map((node, idx) => {
            const isOdd = idx % 2 === 1;
            const isFirst = idx === 0;
            return (
              <article
                key={node.id}
                data-reveal
                className={`relative flex flex-col border-l border-line pl-5 lg:border-l-0 lg:pl-0 ${
                  isOdd ? 'lg:mt-16' : 'lg:mt-0'
                }`}
              >
                {/* Node dot */}
                <div className="mb-4 flex items-center lg:justify-start">
                  <span
                    aria-hidden="true"
                    className={`flex items-center justify-center rounded-full ${
                      isFirst
                        ? 'h-9 w-9 bg-ink shadow-[0_0_24px_rgba(245,245,245,0.28)]'
                        : 'h-7 w-7 border border-line-strong bg-surface'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${isFirst ? 'bg-surface' : 'bg-ink'}`}
                    />
                  </span>
                </div>

                <span className="inline-block w-fit rounded border border-line px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                  {node.badge}
                </span>
                <p className="mt-2 text-xs font-mono text-ink-subtle">{node.dates}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{node.title}</h3>
                <p className="mt-1 text-sm font-semibold text-ink-muted">{node.org}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">{node.summary}</p>
                {node.extra.length > 0 && (
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-subtle">
                    {node.extra.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Achievements & Certificates */}
      <div className="mt-20 border-t border-line pt-14">
        <h3 className="mb-6 text-xs font-mono uppercase tracking-[0.18em] text-ink-subtle">
          Open Source &amp; Competition Achievements
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <article
              key={item.title}
              data-reveal
              className="rounded-2xl border border-line bg-surface-card p-6 transition-colors hover:border-line-strong"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-bold text-ink sm:text-lg">{item.title}</h4>
                {item.date && <span className="text-xs font-mono text-ink-subtle">{item.date}</span>}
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
