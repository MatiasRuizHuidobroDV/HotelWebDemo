import { useEffect, useState } from 'react';
import { ROUTES } from '../router';

const navItems = ROUTES.filter((r) => r.path !== '/' && r.path !== '/reservas').map((r) => ({ label: r.label, href: `#${r.path}` }));

function Navbar({ current }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#dcc7b3]/80 bg-[#fbf6f0]/90 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-lg shadow-[#3d2a1d]/10' : ''
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#/" className="group flex items-center gap-3" aria-label="Hotel Brisa, ir al inicio">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-900 text-brand-50 shadow-md shadow-[#3d2a1d]/25 transition group-hover:scale-105">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M2 19 9 8l4 6 2-3 7 8H2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx="17.5" cy="6.5" r="1.8" fill="currentColor" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-brand-900">Hotel Brisa</span>
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#8a6a54]">Mendoza</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} aria-current={`#${current}` === item.href ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition hover:bg-[#efe3d7] hover:text-brand-900 ${`#${current}` === item.href ? 'bg-[#efe3d7] text-brand-900' : 'text-[#6f513d]'}`}>
              {item.label}
            </a>
          ))}
          <a
            href="#/reservas"
            className="ml-3 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-brand-50 shadow-sm transition hover:bg-[#2f2318]"
          >
            Reserve ahora
          </a>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dcc7b3] bg-white text-brand-700 shadow-sm md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Abrir o cerrar menú"
          aria-expanded={isOpen}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {isOpen && (
        <div className="border-t border-[#dcc7b3] bg-white/95 px-5 py-5 md:hidden">
          <div className="space-y-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={`#${current}` === item.href ? 'page' : undefined}
                className={`block rounded-xl px-3 py-2 text-base font-medium hover:bg-[#efe3d7] ${`#${current}` === item.href ? 'bg-[#efe3d7] text-brand-900' : 'text-brand-700'}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/reservas"
              onClick={() => setIsOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-900 px-4 py-2 text-base font-semibold text-brand-50 shadow-sm hover:bg-[#2f2318]"
            >
              Reserve ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
