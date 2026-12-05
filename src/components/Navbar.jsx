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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-content items-center justify-between px-6 py-4 lg:px-10"
      >
        <a
          href="#about"
          onClick={closeMenu}
          className="text-sm font-bold uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-80"
        >
          {profile.name}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`text-sm font-medium transition-colors ${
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
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-surface transition-transform hover:scale-[1.02]"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button (FR-NAV-03) */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-line-strong px-4 py-1.5 text-sm font-medium text-ink md:hidden"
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
          className="border-t border-line bg-surface px-6 pb-6 pt-4 md:hidden"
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
