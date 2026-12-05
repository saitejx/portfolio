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
  const topPortraitRef = useRef(null);
  const flipCardRef = useRef(null);
  const detailsLeftRef = useRef(null);
  const detailsRightRef = useRef(null);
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

      if (topPortraitRef.current) {
        tl.fromTo(
          topPortraitRef.current,
          { y: 24, opacity: 0.2 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.2
        );
      }

      // 3D flip of the cartoon portrait when scrolling down to About details
      if (flipCardRef.current) {
        gsap.fromTo(
          flipCardRef.current,
          { rotateY: -180, scale: 0.88, opacity: 0.35 },
          {
            rotateY: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: flipCardRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (detailsLeftRef.current) {
        gsap.fromTo(
          detailsLeftRef.current,
          { x: -24, opacity: 0.15 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: detailsLeftRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (detailsRightRef.current) {
        gsap.fromTo(
          detailsRightRef.current,
          { x: 24, opacity: 0.15 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: detailsRightRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      if (el) el.textContent = targetText;
    };
  }, [fullHeadline, reducedMotion]);

  return (
    <section ref={sectionRef} id="about" aria-labelledby="about-heading">
      {/* Top centered editorial hero matching reference */}
      <div className="mx-auto flex min-h-screen max-w-content flex-col justify-between px-6 pb-12 pt-28 lg:px-10 lg:pt-32">
        <div className="my-auto flex flex-col items-center text-center">
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            {profile.title}
          </p>
          <h1
            id="about-heading"
            ref={headlineRef}
            className="max-w-5xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2.4rem, 7.2vw, 6.2rem)' }}
          >
            {fullHeadline}
          </h1>

          <div
            ref={topPortraitRef}
            className="mt-8 w-full max-w-[230px] overflow-hidden rounded-xl border border-line bg-neutral-100 sm:max-w-[260px]"
          >
            <img
              src={saitejaPassport}
              alt={profile.portraitAlt}
              width={280}
              height={360}
              className="aspect-[7/9] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs font-mono uppercase tracking-[0.18em] text-ink-muted sm:text-sm">
          <span>©{currentYear}</span>
          <span>{profile.tag}</span>
        </div>
      </div>

      {/* Scroll-down About details with 3D portrait flip */}
      <div className="mx-auto max-w-content border-t border-line px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10">
          <div ref={detailsLeftRef} className="md:col-span-4">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Hi, I&apos;m
              <br />
              {profile.shortName}.
            </h2>
            <p className="mt-4 text-base font-medium text-ink">
              Software Engineer &amp; B.Tech ECE Student.
            </p>
            <p className="mt-6 text-xs font-mono uppercase tracking-[0.16em] text-ink-subtle">
              Anurag University · Hyderabad, India
            </p>
          </div>

          <div className="flex justify-center md:col-span-4" style={{ perspective: '1100px' }}>
            <div
              ref={flipCardRef}
              style={{ transformStyle: 'preserve-3d' }}
              className="w-full max-w-[240px] overflow-hidden rounded-2xl border border-line bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <img
                src={saitejaPassport}
                alt={profile.portraitAlt}
                width={280}
                height={360}
                loading="lazy"
                className="aspect-[7/9] w-full object-cover object-top"
              />
            </div>
          </div>

          <div ref={detailsRightRef} className="md:col-span-4">
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-transform hover:scale-[1.02]"
              >
                Explore Projects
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
      </div>
    </section>
  );
}
