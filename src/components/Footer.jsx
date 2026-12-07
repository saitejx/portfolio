import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import char01 from '../assets/crowd/char-01.png';
import char02 from '../assets/crowd/char-02.png';
import char03 from '../assets/crowd/char-03.png';
import char04 from '../assets/crowd/char-04.png';
import char05 from '../assets/crowd/char-05.png';
import char06 from '../assets/crowd/char-06.png';
import char07 from '../assets/crowd/char-07.png';
import char08 from '../assets/crowd/char-08.png';
import char09 from '../assets/crowd/char-09.png';
import char10 from '../assets/crowd/char-10.png';
import char11 from '../assets/crowd/char-11.png';
import char12 from '../assets/crowd/char-12.png';
import saitejaFooterImg from '../assets/saiteja-footer.png';
import { profile } from '../data/content';
import { NAV_ITEMS } from './Navbar';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Left-to-right walking stream (every character faces RIGHT)
// Naturally RIGHT: char01, char03, char04, char05, char06, char07, char09, char10, char12
// Naturally LEFT (flip: true): char02, char08, char11
const LEFT_TO_RIGHT_WALKERS = [
  { src: char01, height: 'h-[125px] sm:h-[160px] md:h-[188px]', delay: '0s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char04, height: 'h-[135px] sm:h-[172px] md:h-[202px]', delay: '0.22s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char03, height: 'h-[130px] sm:h-[166px] md:h-[195px]', delay: '0.4s', flip: false, gap: 'mr-3 sm:mr-6 -ml-5 sm:-ml-7' },
  { src: char06, height: 'h-[122px] sm:h-[156px] md:h-[182px]', delay: '0.15s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char09, height: 'h-[132px] sm:h-[168px] md:h-[198px]', delay: '0.35s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char12, height: 'h-[108px] sm:h-[138px] md:h-[162px]', delay: '0.55s', flip: false, gap: 'mr-4 sm:mr-8 -ml-5 sm:-ml-7' },
  { src: char10, height: 'h-[130px] sm:h-[165px] md:h-[194px]', delay: '0.18s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char02, height: 'h-[128px] sm:h-[162px] md:h-[190px]', delay: '0.44s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char07, height: 'h-[134px] sm:h-[170px] md:h-[200px]', delay: '0.28s', flip: false, gap: 'mr-3 sm:mr-6 -ml-5 sm:-ml-7' },
  { src: char05, height: 'h-[124px] sm:h-[158px] md:h-[185px]', delay: '0.6s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char11, height: 'h-[130px] sm:h-[164px] md:h-[192px]', delay: '0.1s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-8' },
  { src: char08, height: 'h-[105px] sm:h-[134px] md:h-[156px]', delay: '0.48s', flip: true, gap: 'mr-4 sm:mr-8 -ml-5 sm:-ml-7' },
];

// Right-to-left walking stream (every character faces LEFT)
// Naturally LEFT: char02, char08, char11
// Naturally RIGHT (flip: true): char01, char03, char04, char05, char06, char07, char09, char10, char12
const RIGHT_TO_LEFT_WALKERS = [
  { src: char02, height: 'h-[124px] sm:h-[158px] md:h-[184px]', delay: '0.1s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char08, height: 'h-[102px] sm:h-[130px] md:h-[152px]', delay: '0.32s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char06, height: 'h-[120px] sm:h-[152px] md:h-[178px]', delay: '0.52s', flip: true, gap: 'mr-2 sm:mr-5 -ml-5 sm:-ml-7' },
  { src: char09, height: 'h-[128px] sm:h-[162px] md:h-[190px]', delay: '0.18s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char11, height: 'h-[126px] sm:h-[160px] md:h-[186px]', delay: '0.42s', flip: false, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char05, height: 'h-[118px] sm:h-[148px] md:h-[172px]', delay: '0.64s', flip: true, gap: 'mr-3 sm:mr-6 -ml-5 sm:-ml-7' },
  { src: char07, height: 'h-[130px] sm:h-[164px] md:h-[192px]', delay: '0.24s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char10, height: 'h-[124px] sm:h-[156px] md:h-[182px]', delay: '0.48s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char12, height: 'h-[106px] sm:h-[134px] md:h-[158px]', delay: '0.14s', flip: true, gap: 'mr-2 sm:mr-5 -ml-5 sm:-ml-7' },
  { src: char03, height: 'h-[128px] sm:h-[162px] md:h-[188px]', delay: '0.38s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char01, height: 'h-[122px] sm:h-[154px] md:h-[180px]', delay: '0.58s', flip: true, gap: '-mx-5 sm:-mx-7 md:-mx-9' },
  { src: char04, height: 'h-[130px] sm:h-[164px] md:h-[190px]', delay: '0.28s', flip: true, gap: 'mr-3 sm:mr-6 -ml-5 sm:-ml-7' },
];

function WalkerTrack({ walkers, directionClass, isFront = false }) {
  const repeated = [...walkers, ...walkers];
  return (
    <div className={`${directionClass} flex w-[200%] min-w-[1440px] items-end justify-between`}>
      {repeated.map((walker, idx) => (
        <div
          key={`${isFront ? 'f' : 'b'}-${idx}`}
          className={`crowd-bob flex shrink-0 justify-center ${walker.gap}`}
          style={{ animationDelay: walker.delay }}
        >
          <img
            src={walker.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`${walker.height} w-auto max-w-none object-contain object-bottom ${
              walker.flip ? '-scale-x-100' : ''
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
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
              Learning. Building. Experimenting.
              <br />
              B.Tech ECE &amp; Full-Stack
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
        <div className="relative flex min-h-[320px] items-end justify-center overflow-hidden pt-16 sm:min-h-[400px] sm:pt-20 md:min-h-[470px]">
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 z-0 select-none text-center font-bold uppercase leading-none tracking-[-0.05em] text-neutral-950 opacity-[0.09] sm:top-8"
            style={{ fontSize: 'clamp(3.2rem, 17vw, 15.5rem)' }}
          >
            {profile.footerWordmark}.
          </div>

          {/* Back crowd stream (elevated dense clusters walking left-to-right) */}
          <div className="relative z-10 w-full overflow-hidden pb-12 opacity-65 sm:pb-16 md:pb-20">
            <WalkerTrack walkers={LEFT_TO_RIGHT_WALKERS} directionClass="crowd-track-right" />
          </div>

          {/* Saiteja standing still in the middle-back */}
          <div className="pointer-events-none absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 sm:-bottom-10 md:-bottom-12">
            <img
              src={saitejaFooterImg}
              alt="Illustrated portrait of Telukutla Saiteja standing in the middle-back"
              width={240}
              height={420}
              loading="lazy"
              className="h-[290px] w-auto object-contain object-bottom sm:h-[370px] md:h-[445px]"
            />
          </div>

          {/* Front crowd stream (6 individual characters walking right-to-left) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full overflow-hidden">
            <WalkerTrack
              walkers={RIGHT_TO_LEFT_WALKERS}
              directionClass="crowd-track-left"
              isFront
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
