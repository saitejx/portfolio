import { useEffect, useState } from 'react';
import { profile } from '../data/content';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled ? 'top-3 px-4 sm:top-4' : 'top-0 px-0'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex items-center justify-between backdrop-blur-md transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-3xl rounded-full border border-line-strong bg-surface-elevated/90 px-5 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'max-w-full border-b border-line bg-surface/90 px-6 py-4 lg:px-10'
        }`}
      >
        <a
          href="#about"
          onClick={closeMenu}
          className={`font-bold tracking-tight text-ink transition-all duration-300 hover:opacity-80 ${
            scrolled ? 'text-sm' : 'text-sm uppercase tracking-[0.18em]'
          }`}
        >
          {scrolled ? `${profile.shortName}.` : profile.name}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 md:flex">
          <ul className="flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`text-xs font-medium transition-colors sm:text-sm ${
                      isActive ? 'text-ink underline underline-offset-8' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className={`rounded-full bg-ink font-semibold text-surface transition-all duration-300 hover:scale-[1.03] ${
              scrolled ? 'px-4 py-1.5 text-xs' : 'px-5 py-2 text-sm'
            }`}
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button (FR-NAV-03) */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-line-strong px-4 py-1.5 text-xs font-medium text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className={`mx-auto mt-2 border border-line bg-surface/95 px-6 pb-6 pt-4 backdrop-blur-md md:hidden ${
            scrolled ? 'max-w-3xl rounded-2xl' : 'border-x-0 border-t-0'
          }`}
        >
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block py-1 text-base font-medium ${
                      isActive ? 'text-ink underline underline-offset-4' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="inline-block rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-surface"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
