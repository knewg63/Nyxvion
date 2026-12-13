import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NYXVION_LOGO_SRC } from '../data/apps';

const NAV_LINKS = [
  { href: '#uygulamalar', label: 'Uygulamalar' },
  { href: '#mimari', label: 'Mimari' },
  { href: '#yol-haritasi', label: 'Yol Haritası' },
  { href: '#iletisim', label: 'İletişim' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 border-x border-white/[0.08] px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[16px] font-semibold tracking-[-0.02em] text-[#ececee] transition-colors hover:text-white"
        >
          <img
            src={NYXVION_LOGO_SRC}
            alt="Nyxvion logosu"
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0 rounded-md object-cover mix-blend-lighten"
          />
          <span>Nyxvion</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Ana gezinme" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-[13.5px] font-medium text-[#a1a1aa] transition-colors duration-150 hover:text-[#ececee] hover:underline hover:decoration-white/30 hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#uygulamalar"
            className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#ececee] px-3.5 text-[13px] font-semibold text-[#09090b] transition-colors duration-150 hover:bg-white sm:px-4"
          >
            Uygulamaları Keşfet
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Gezinme menüsünü kapat' : 'Gezinme menüsünü aç'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111113] text-[#a1a1aa] transition-colors hover:border-white/[0.18] hover:text-[#ececee] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobil gezinme"
          className="border-t border-white/[0.08] bg-[#0c0c0e] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[#a1a1aa] transition-colors hover:bg-[#161619] hover:text-[#ececee]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
