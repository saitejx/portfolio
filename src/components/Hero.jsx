import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { profile } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>';

export default function Hero() {
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const portraitRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const fullHeadline = `‹ ${profile.title} />`;

  useEffect(() => {
    const el = headlineRef.current;
    if (!el || reducedMotion) return undefined;

    const targetText = fullHeadline;
    const state = { progress: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Letter scramble and overlap into place over ~1.2s (Section 4.3)
      tl.to(state, {
        progress: 1,
        duration: 1.2,
        ease: 'power3.out',
        onUpdate: () => {
          const revealedCount = Math.floor(state.progress * targetText.length);
          let next = '';
          for (let i = 0; i < targetText.length; i += 1) {
            const ch = targetText[i];
            if (ch === ' ') {
              next += ' ';
            } else if (i < revealedCount) {
              next += ch;
            } else {
              next += SCRAMBLE_CHARS[(i * 7 + Math.floor(state.progress * 30)) % SCRAMBLE_CHARS.length];
            }
          }
          el.textContent = next;
        },
        onComplete: () => {
          el.textContent = targetText;
        },
      });

      if (subRef.current) {
        tl.fromTo(
          subRef.current,
          { y: 16, opacity: 0.2 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          0.25
        );
      }

      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { y: 20, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.2
        );
      }
    });

    return () => {
      ctx.revert();
      if (el) el.textContent = targetText;
    };
  }, [fullHeadline, reducedMotion]);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="mx-auto flex min-h-screen max-w-content flex-col justify-between px-6 pb-14 pt-28 lg:px-10 lg:pb-20 lg:pt-36"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink-muted sm:text-sm">
        <span>{profile.tag}</span>
        <span>©{currentYear} {profile.name}</span>
      </div>

      <div className="my-auto grid grid-cols-1 items-end gap-10 py-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-ink-muted">
            {profile.name}
          </p>
          <h1
            ref={headlineRef}
            className="font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2.5rem, 7.2vw, 6.5rem)' }}
          >
            {fullHeadline}
          </h1>
          <div ref={subRef} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-transform hover:scale-[1.02]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div ref={portraitRef} className="lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-card">
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              width={480}
              height={560}
              className="aspect-[6/7] w-full object-cover grayscale"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-ink-subtle">
        <span>Scroll to explore</span>
        <span>B.Tech ECE · Open Source</span>
      </div>
    </section>
  );
}
