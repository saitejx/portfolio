import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import saitejaPassport from '../assets/saiteja-passport.png';
import { profile } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>';

export default function About() {
  const stageRef = useRef(null);
  const headlineWrapRef = useRef(null);
  const headlineRef = useRef(null);
  const metaBarRef = useRef(null);
  const portraitRef = useRef(null);
  const detailsLeftRef = useRef(null);
  const detailsRightRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const fullHeadline = `‹ ${profile.name.toUpperCase()} />`;

  useEffect(() => {
    const el = headlineRef.current;
    const stageEl = stageRef.current;
    if (!el || !stageEl || reducedMotion) return undefined;

    const targetText = fullHeadline;
    const state = { progress: 0 };

    const ctx = gsap.context(() => {
      // Initial load scramble
      const introTl = gsap.timeline();
      introTl.to(state, {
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

      // Desktop pinned scroll choreography: single portrait flips in 3D while details rise up
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.set([detailsLeftRef.current, detailsRightRef.current], {
          opacity: 0,
          y: 44,
          filter: 'blur(6px)',
        });

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: stageEl,
            start: 'top top',
            end: '+=90%',
            pin: true,
            scrub: 0.6,
          },
        });

        // Hero headline & bottom metadata fade/blur out
        scrollTl.to(
          [headlineWrapRef.current, metaBarRef.current],
          {
            opacity: 0,
            y: -36,
            filter: 'blur(6px)',
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0
        );

        // Single portrait moves to vertical center and flips 360deg in 3D
        scrollTl.to(
          portraitRef.current,
          {
            rotateY: 360,
            y: -85,
            scale: 1.04,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          0.05
        );

        // About details rise up and unblur beside the single portrait
        scrollTl.to(
          [detailsLeftRef.current, detailsRightRef.current],
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
          },
          0.38
        );
      });
    }, stageRef);

    return () => {
      ctx.revert();
      if (el) el.textContent = targetText;
    };
  }, [fullHeadline, reducedMotion]);

  return (
    <section
      ref={stageRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto flex min-h-screen max-w-content flex-col justify-between overflow-hidden px-6 pb-10 pt-24 lg:px-10 lg:pt-28"
    >
      {/* Top Hero Headline */}
      <div ref={headlineWrapRef} className="mt-4 flex flex-col items-center text-center">
        <p className="mb-2 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
          {profile.title}
        </p>
        <h1
          id="about-heading"
          ref={headlineRef}
          className="max-w-5xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-ink"
          style={{ fontSize: 'clamp(2.2rem, 6.4vw, 5.4rem)' }}
        >
          {fullHeadline}
        </h1>
      </div>

      {/* Center Stage: ONE portrait flanked by About details that appear on scroll */}
      <div className="my-auto grid grid-cols-1 items-center gap-8 py-6 md:grid-cols-12 md:gap-8">
        <div ref={detailsLeftRef} className="order-2 md:order-1 md:col-span-4">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Hi, I&apos;m
            <br />
            {profile.shortName}.
          </h2>
          <p className="mt-3 text-sm font-medium text-ink sm:text-base">
            Software Engineer &amp; B.Tech ECE Student.
          </p>
          <p className="mt-4 text-xs font-mono uppercase tracking-[0.16em] text-ink-subtle">
            Anurag University · Hyderabad, India
          </p>
        </div>

        <div
          className="order-1 flex justify-center md:order-2 md:col-span-4"
          style={{ perspective: '1100px' }}
        >
          <div
            ref={portraitRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:max-w-[245px]"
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

        <div ref={detailsRightRef} className="order-3 md:col-span-4">
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-transform hover:scale-[1.02]"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div
        ref={metaBarRef}
        className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs font-mono uppercase tracking-[0.18em] text-ink-muted sm:text-sm"
      >
        <span>©{currentYear}</span>
        <span>{profile.tag}</span>
      </div>
    </section>
  );
}
