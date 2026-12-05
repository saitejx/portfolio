import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import saitejaPassport from '../assets/saiteja-passport.png';
import { profile } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>';

export default function About() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const portraitRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const fullHeadline = `‹ ${profile.name.toUpperCase()} />`;

  useEffect(() => {
    const el = headlineRef.current;
    if (!el || reducedMotion) return undefined;

    const targetText = fullHeadline;
    const state = { progress: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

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

        // Smooth scroll-linked parallax & subtle scale as you scroll past About
        gsap.to(portraitRef.current, {
          y: -36,
          scale: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (el) {
        gsap.to(el, {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      if (el) el.textContent = targetText;
    };
  }, [fullHeadline, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto flex min-h-screen max-w-content flex-col justify-between px-6 pb-14 pt-28 lg:px-10 lg:pb-20 lg:pt-36"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink-muted sm:text-sm">
        <span>{profile.tag}</span>
        <span>
          ©{currentYear} {profile.name}
        </span>
      </div>

      <div className="my-auto grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-ink-muted">
            {profile.title}
          </p>
          <h1
            id="about-heading"
            ref={headlineRef}
            className="font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2.4rem, 6.8vw, 6rem)' }}
          >
            {fullHeadline}
          </h1>
          <div ref={subRef}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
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
                Let&apos;s talk
              </a>
            </div>
          </div>
        </div>

        <div ref={portraitRef} className="lg:col-span-4 lg:flex lg:justify-end">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-line bg-neutral-100 lg:mx-0">
            <img
              src={saitejaPassport}
              alt={profile.portraitAlt}
              width={280}
              height={360}
              className="aspect-[7/9] w-full object-cover object-top"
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
