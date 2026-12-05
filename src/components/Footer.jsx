import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import saitejaFooterImg from '../assets/saiteja-footer.png';
import { profile } from '../data/content';
import { NAV_ITEMS } from './Navbar';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const BACK_TRACK = [
  { id: 'b1', x: 60, y: 180, scale: 0.64, row: 'back', hair: 'curly', outfit: 'hoodie', glasses: true, beard: false },
  { id: 'b2', x: 165, y: 175, scale: 0.67, row: 'back', hair: 'bun', outfit: 'collar', glasses: false, beard: false },
  { id: 'b3', x: 270, y: 178, scale: 0.65, row: 'back', hair: 'short', outfit: 'jacket', glasses: false, beard: true },
  { id: 'b4', x: 375, y: 174, scale: 0.68, row: 'back', hair: 'hijab', outfit: 'tunic', glasses: false, beard: false },
  { id: 'b5', x: 480, y: 180, scale: 0.64, row: 'back', hair: 'parted', outfit: 'sweater', glasses: true, beard: false },
  { id: 'b6', x: 720, y: 178, scale: 0.66, row: 'back', hair: 'bob', outfit: 'collar', glasses: true, beard: false },
  { id: 'b7', x: 825, y: 174, scale: 0.68, row: 'back', hair: 'cap', outfit: 'hoodie', glasses: false, beard: true },
  { id: 'b8', x: 930, y: 176, scale: 0.65, row: 'back', hair: 'long', outfit: 'jacket', glasses: false, beard: false },
  { id: 'b9', x: 1035, y: 180, scale: 0.67, row: 'back', hair: 'curly', outfit: 'sweater', glasses: true, beard: false },
  { id: 'b10', x: 1140, y: 178, scale: 0.64, row: 'back', hair: 'short', outfit: 'collar', glasses: false, beard: false },
];

const FRONT_TRACK = [
  { id: 'f1', x: 70, y: 248, scale: 0.72, row: 'front', hair: 'long', outfit: 'jacket', glasses: false, beard: false },
  { id: 'f2', x: 195, y: 254, scale: 0.75, row: 'front', hair: 'parted', outfit: 'hoodie', glasses: true, beard: true },
  { id: 'f3', x: 320, y: 250, scale: 0.7, row: 'front', hair: 'bob', outfit: 'sweater', glasses: false, beard: false },
  { id: 'f4', x: 445, y: 256, scale: 0.73, row: 'front', hair: 'short', outfit: 'tshirt', glasses: false, beard: false },
  { id: 'f5', x: 580, y: 258, scale: 0.66, row: 'front', hair: 'cap', outfit: 'tshirt', glasses: false, beard: false },
  { id: 'f6', x: 715, y: 254, scale: 0.74, row: 'front', hair: 'wave', outfit: 'jacket', glasses: false, beard: false },
  { id: 'f7', x: 840, y: 250, scale: 0.71, row: 'front', hair: 'bun', outfit: 'collar', glasses: true, beard: false },
  { id: 'f8', x: 965, y: 256, scale: 0.74, row: 'front', hair: 'short', outfit: 'hoodie', glasses: false, beard: true },
  { id: 'f9', x: 1090, y: 252, scale: 0.71, row: 'front', hair: 'long', outfit: 'tshirt', glasses: false, beard: false },
];

function InkCharacter({ fig, bobDelay = '0s' }) {
  const isBack = fig.row === 'back';
  const strokeColor = isBack ? '#404040' : '#0A0A0A';
  const fillDark = isBack ? '#404040' : '#0A0A0A';

  return (
    <g transform={`translate(${fig.x}, ${fig.y}) scale(${fig.scale})`}>
      <g
        className="crowd-motion crowd-bob"
        style={{ animationDelay: bobDelay }}
        data-row={fig.row}
        stroke={strokeColor}
        strokeWidth={isBack ? '2' : '2.4'}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Neck */}
        <path d="M-10 -24 L-10 -6 L10 -6 L10 -24" fill="#FFFFFF" />
        <path d="M-9 -17 Q0 -12 9 -17" fill={fillDark} opacity="0.18" stroke="none" />

        {/* Shoulders & Torso */}
        {fig.outfit === 'hoodie' && (
          <g>
            <path d="M-58 95 C-56 26, -34 2, -14 -4 L0 8 L14 -4 C34 2, 56 26, 58 95 Z" fill="#FFFFFF" />
            <path d="M-22 -4 C-24 14, -10 22, 0 22 C10 22, 24 14, 22 -4" fill="#FFFFFF" />
            <line x1="-6" y1="22" x2="-6" y2="50" />
            <line x1="6" y1="22" x2="6" y2="50" />
            <path d="M-38 42 L-34 95 M38 42 L34 95" strokeWidth="1.6" />
          </g>
        )}

        {fig.outfit === 'jacket' && (
          <g>
            <path d="M-58 95 C-56 26, -34 2, -12 -5 L0 10 L12 -5 C34 2, 56 26, 58 95 Z" fill={fillDark} />
            <path d="M-11 -4 L0 24 L11 -4 Z" fill="#FFFFFF" />
            <path d="M-20 0 L-8 28 L-16 32 L-28 8 Z" fill="#FFFFFF" />
            <path d="M20 0 L8 28 L16 32 L28 8 Z" fill="#FFFFFF" />
          </g>
        )}

        {fig.outfit === 'collar' && (
          <g>
            <path d="M-56 95 C-54 28, -32 4, -12 -5 L0 8 L12 -5 C32 4, 54 28, 56 95 Z" fill="#FFFFFF" />
            <path d="M-12 -5 L-4 14 L0 6 L4 14 L12 -5" />
            <line x1="0" y1="14" x2="0" y2="95" strokeWidth="1.6" />
            <path d="M-36 38 L-34 95 M36 38 L34 95" strokeWidth="1.6" />
          </g>
        )}

        {(fig.outfit === 'sweater' || fig.outfit === 'tshirt' || fig.outfit === 'tunic') && (
          <g>
            <path
              d="M-56 95 C-54 28, -32 4, -12 -5 C-4 4, 4 4, 12 -5 C32 4, 54 28, 56 95 Z"
              fill={fig.outfit === 'tshirt' ? fillDark : '#FFFFFF'}
            />
            <path d="M-14 -3 Q0 10 14 -3" stroke={fig.outfit === 'tshirt' ? '#FFFFFF' : strokeColor} />
            <path
              d="M-36 42 L-33 95 M36 42 L33 95"
              stroke={fig.outfit === 'tshirt' ? '#FFFFFF' : strokeColor}
              strokeWidth="1.6"
            />
          </g>
        )}

        {/* Back hair layer */}
        {fig.hair === 'long' && (
          <path
            d="M-26 -58 C-34 -22, -36 10, -28 32 L28 32 C36 10, 34 -22, 26 -58 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'bob' && (
          <path
            d="M-26 -54 C-32 -28, -30 -8, -22 2 L22 2 C30 -8, 32 -28, 26 -54 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'hijab' && (
          <path
            d="M-28 -54 C-34 -24, -36 8, -22 28 Q0 40 22 28 C36 8, 34 -24, 28 -54 C18 -76, -18 -76, -28 -54 Z"
            fill="#FFFFFF"
          />
        )}

        {/* Ears */}
        <path d="M-22 -44 C-27 -44, -27 -32, -21 -30" fill="#FFFFFF" />
        <path d="M22 -44 C27 -44, 27 -32, 21 -30" fill="#FFFFFF" />

        {/* Head */}
        <path
          d="M-22 -50 C-22 -72, 22 -72, 22 -50 C22 -26, 13 -14, 0 -14 C-13 -14, -22 -26, -22 -50 Z"
          fill="#FFFFFF"
        />

        {/* Front hair styles */}
        {fig.hair === 'short' && (
          <path
            d="M-23 -48 C-25 -74, 25 -74, 23 -48 C14 -58, -14 -58, -23 -48 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'parted' && (
          <path
            d="M-23 -46 C-26 -74, 26 -74, 23 -46 C12 -60, -2 -52, -23 -46 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'curly' && (
          <path
            d="M-24 -46 C-30 -60, -20 -74, -8 -70 C-2 -78, 10 -76, 14 -68 C26 -72, 30 -56, 24 -46 C14 -58, -14 -58, -24 -46 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'wave' && (
          <path
            d="M-23 -46 C-24 -74, 24 -74, 23 -46 C10 -62, -6 -48, -23 -46 Z"
            fill={fillDark}
          />
        )}
        {fig.hair === 'bun' && (
          <>
            <circle cx="0" cy="-76" r="10" fill={fillDark} />
            <path d="M-22 -48 C-22 -70, 22 -70, 22 -48 C12 -58, -12 -58, -22 -48 Z" fill={fillDark} />
          </>
        )}
        {fig.hair === 'cap' && (
          <>
            <path d="M-23 -50 C-23 -74, 23 -74, 23 -50 Z" fill={fillDark} />
            <path d="M-23 -50 L32 -48" strokeWidth="3.2" />
          </>
        )}
        {fig.hair === 'long' && (
          <path d="M-22 -50 C-20 -72, 20 -72, 22 -50 C8 -60, -8 -60, -22 -50 Z" fill={fillDark} />
        )}
        {fig.hair === 'bob' && (
          <path d="M-22 -50 C-20 -72, 20 -72, 22 -50 C10 -58, -10 -58, -22 -50 Z" fill={fillDark} />
        )}
        {fig.hair === 'hijab' && (
          <path d="M-22 -52 C-12 -64, 12 -64, 22 -52" strokeWidth="2.2" />
        )}

        {/* Eyebrows & Eyes */}
        <path d="M-13 -48 Q-8 -51 -4 -48" strokeWidth="1.8" />
        <path d="M4 -48 Q8 -51 13 -48" strokeWidth="1.8" />
        <circle cx="-8.5" cy="-42" r="2" fill={strokeColor} stroke="none" />
        <circle cx="8.5" cy="-42" r="2" fill={strokeColor} stroke="none" />

        {/* Nose & Smile */}
        <path d="M0 -42 L-1.5 -33 L2 -32" strokeWidth="1.5" />
        <path d="M-6 -26 Q0 -21 6 -26" strokeWidth="1.8" />

        {/* Glasses */}
        {fig.glasses && (
          <g strokeWidth="1.8">
            <rect x="-15" y="-47" width="12" height="9" rx="2.5" fill="none" />
            <rect x="3" y="-47" width="12" height="9" rx="2.5" fill="none" />
            <line x1="-3" y1="-43" x2="3" y2="-43" />
          </g>
        )}

        {/* Beard */}
        {fig.beard && (
          <path
            d="M-18 -34 C-18 -14, 18 -14, 18 -34 C12 -20, -12 -20, -18 -34 Z"
            fill={fillDark}
            opacity="0.85"
          />
        )}
      </g>
    </g>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const backCrowdRef = useRef(null);
  const midCrowdRef = useRef(null);
  const frontCrowdRef = useRef(null);
  const heroFigRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || reducedMotion) return undefined;

    const motionNodes = Array.from(footerEl.querySelectorAll('.crowd-motion'));

    const ctx = gsap.context(() => {
      // Wordmark fade-in
      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { opacity: 0.03, y: 20 },
          {
            opacity: 0.09,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // Back row walks left-to-right behind Saiteja
      if (backCrowdRef.current) {
        gsap.fromTo(
          backCrowdRef.current,
          { x: -1200 },
          {
            x: 0,
            duration: 38,
            repeat: -1,
            ease: 'none',
          }
        );
      }

      // Mid row walks right-to-left at a slower independent pace
      if (midCrowdRef.current) {
        gsap.fromTo(
          midCrowdRef.current,
          { x: 0 },
          {
            x: -1200,
            duration: 31,
            repeat: -1,
            ease: 'none',
          }
        );
      }

      // Front row walks right-to-left in front of Saiteja's lower body
      if (frontCrowdRef.current) {
        gsap.fromTo(
          frontCrowdRef.current,
          { x: 0 },
          {
            x: -1200,
            duration: 23,
            repeat: -1,
            ease: 'none',
          }
        );
      }

      // Natural walking bob on each pedestrian while Saiteja stands still in the middle-back
      motionNodes.forEach((node, idx) => {
        gsap.to(node, {
          y: -4 - (idx % 3) * 1.5,
          rotation: (idx % 2 === 0 ? 1 : -1) * 0.8,
          transformOrigin: '50% 100%',
          duration: 0.65 + (idx % 4) * 0.14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: (idx % 5) * 0.12,
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer ref={footerRef} aria-label="Footer">
      {/* Top dark metadata bar */}
      <div className="border-t border-line bg-surface text-ink">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-8 px-6 py-12 md:grid-cols-12 lg:px-10">
          <div className="md:col-span-4">
            <p className="text-lg font-bold tracking-tight">{profile.shortName}.</p>
            <p className="mt-2 text-xs text-ink-muted">
              Software Engineer
              <br />
              ECE &amp; Full-Stack Developer
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 text-xs font-mono uppercase tracking-[0.16em] text-ink-subtle">
              Explore
            </p>
            <ul className="grid grid-cols-3 gap-x-4 gap-y-2 text-sm text-ink-muted">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-ink">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="mb-3 text-xs font-mono uppercase tracking-[0.16em] text-ink-subtle">
              Get in touch
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              {profile.email} ↗
            </a>
            <p className="mt-3 text-xs text-ink-subtle">
              © {currentYear} {profile.name}
            </p>
          </div>
        </div>

        {/* "See you around." & "Back to top" bar above the white illustration band */}
        <div className="mx-auto flex max-w-content items-center justify-between border-t border-line px-6 py-6 lg:px-10">
          <p className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">See you around.</p>
          <a
            href="#about"
            className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>

      {/* White editorial illustration band */}
      <div className="relative overflow-hidden bg-white text-neutral-950">
        {/* Wordmark + Back Crowd + Saiteja (in between) + Front Crowd */}
        <div className="relative flex min-h-[260px] items-end justify-center overflow-hidden pt-10 sm:min-h-[320px] md:min-h-[380px]">
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2 z-0 select-none text-center font-bold uppercase leading-none tracking-[-0.05em] text-neutral-950 opacity-[0.09]"
            style={{ fontSize: 'clamp(4.5rem, 19vw, 15.5rem)' }}
          >
            {profile.footerWordmark}.
          </div>

          {/* Back row (walking left-to-right behind Saiteja) */}
          <div className="relative z-10 w-full overflow-hidden">
            <div className="crowd-track-right flex w-[200%]">
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                role="img"
                aria-label="Animated editorial ink crowd walking around Telukutla Saiteja"
                className="h-auto w-1/2 shrink-0"
              >
                <g opacity="0.55">
                  {BACK_TRACK.filter((_, i) => i % 2 === 0).map((fig, idx) => (
                    <InkCharacter key={fig.id} fig={fig} bobDelay={`${(idx * 0.15).toFixed(2)}s`} />
                  ))}
                </g>
              </svg>
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                aria-hidden="true"
                className="h-auto w-1/2 shrink-0"
              >
                <g opacity="0.55">
                  {BACK_TRACK.filter((_, i) => i % 2 === 0).map((fig, idx) => (
                    <InkCharacter key={`${fig.id}-dup`} fig={fig} bobDelay={`${(idx * 0.15).toFixed(2)}s`} />
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* Mid row (walking right-to-left around Saiteja) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 w-full overflow-hidden">
            <div className="crowd-track-left-mid flex w-[200%]">
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                aria-hidden="true"
                className="h-auto w-1/2 shrink-0"
              >
                <g opacity="0.82">
                  {BACK_TRACK.filter((_, i) => i % 2 === 1).map((fig, idx) => (
                    <InkCharacter key={fig.id} fig={fig} bobDelay={`${(idx * 0.18).toFixed(2)}s`} />
                  ))}
                </g>
              </svg>
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                aria-hidden="true"
                className="h-auto w-1/2 shrink-0"
              >
                <g opacity="0.82">
                  {BACK_TRACK.filter((_, i) => i % 2 === 1).map((fig, idx) => (
                    <InkCharacter key={`${fig.id}-dup`} fig={fig} bobDelay={`${(idx * 0.18).toFixed(2)}s`} />
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* Saiteja standing still in the middle-back */}
          <div
            ref={heroFigRef}
            className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 sm:bottom-5 md:bottom-6"
          >
            <img
              src={saitejaFooterImg}
              alt="Illustrated portrait of Telukutla Saiteja standing in the middle-back"
              width={240}
              height={420}
              loading="lazy"
              className="h-[250px] w-auto object-contain object-bottom sm:h-[320px] md:h-[385px]"
            />
          </div>

          {/* Front row (walking right-to-left in front of Saiteja's lower body) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full overflow-hidden">
            <div className="crowd-track-left flex w-[200%]">
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                aria-hidden="true"
                className="h-auto w-1/2 shrink-0"
              >
                {FRONT_TRACK.map((fig, idx) => (
                  <InkCharacter key={fig.id} fig={fig} bobDelay={`${(idx * 0.13).toFixed(2)}s`} />
                ))}
                <line x1="0" y1="308" x2="1200" y2="308" stroke="#0A0A0A" strokeWidth="2.5" />
              </svg>
              <svg
                viewBox="0 0 1200 310"
                width="1200"
                height="310"
                aria-hidden="true"
                className="h-auto w-1/2 shrink-0"
              >
                {FRONT_TRACK.map((fig, idx) => (
                  <InkCharacter key={`${fig.id}-dup`} fig={fig} bobDelay={`${(idx * 0.13).toFixed(2)}s`} />
                ))}
                <line x1="0" y1="308" x2="1200" y2="308" stroke="#0A0A0A" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
