import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ClicSocialLogo } from './ClicSocialLogo';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#vitrina', label: 'Vitrina' },
  { href: '#planes', label: 'Planes' },
  { href: '#proceso', label: 'Proceso' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#3B178A]/80 backdrop-blur-md border-b border-white/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CE1E6] rounded-xl"
          aria-label="Clic Social inicio"
        >
          <ClicSocialLogo variant="compact" />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/90"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#9DF3E2] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CE1E6] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#prueba-gratis"
            className="clic-btn-neo hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#FF78C4] text-[#0E1238] font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] hover:bg-[#ff8fd0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Prueba gratis
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 border border-white/30 text-white hover:bg-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5CE1E6]"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#2D116D]/95 backdrop-blur-lg border-t border-white/15 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-white hover:bg-white/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#prueba-gratis"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-5 py-3 rounded-xl bg-[#FF78C4] text-[#0E1238] font-display font-bold text-base border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238]"
          >
            Pedir prueba gratis
          </a>
        </div>
      )}
    </header>
  );
}
