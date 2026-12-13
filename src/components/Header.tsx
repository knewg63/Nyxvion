import { useState } from 'react';
import { ArrowUpRight, Command, Menu, X } from 'lucide-react';
import { NYXVION_LOGO_SRC } from '../data/apps';

interface HeaderProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { href: '#uygulamalar', label: 'Uygulamalar' },
  { href: '#mimari', label: 'Mimari' },
  { href: '#yol-haritasi', label: 'Yol Haritası' },
  { href: '#iletisim', label: 'İletişim' },
];

export function Header({ onOpenPalette }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 border-x border-white/[0.08] px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[15.5px] font-semibold tracking-[-0.02em] text-[#ececee] transition-colors hover:text-white"
        >
          <img
            src={NYXVION_LOGO_SRC}
            alt="Nyxvion logosu"
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0 rounded-md object-cover mix-blend-lighten"
          />
          <span>Nyxvion</span>
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Ana gezinme" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-[13.5px] font-medium text-[#a1a1aa] transition-colors duration-150 hover:text-[#ececee]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quiet Command Trigger + Active Product Link */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Nyxvion Başlatıcıyı aç"
            className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.09] bg-[#0e0e11] px-3 text-[12.5px] font-medium text-[#a1a1aa] transition-colors hover:border-white/[0.2] hover:text-[#ececee] sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-[#787885]" aria-hidden="true" />
            <span>Başlatıcı</span>
            <kbd className="font-mono-tabular rounded border border-white/[0.09] bg-[#09090b] px-1.5 py-0.5 text-[10.5px] text-[#787885]">
              ⌘K
            </kbd>
          </button>

          <a
            href="https://deck.nyxvion.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#141418] px-3.5 text-[13px] font-medium text-[#ececee] transition-colors duration-150 hover:border-white/[0.28] hover:bg-[#1a1a20]"
          >
            <span>Decks</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#a1a1aa]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Gezinme menüsünü kapat' : 'Gezinme menüsünü aç'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111113] text-[#a1a1aa] transition-colors hover:border-white/[0.18] hover:text-[#ececee] md:hidden"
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
          <div className="mx-auto flex max-w-[1160px] flex-col gap-1">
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
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPalette();
              }}
              className="mt-1 flex min-h-[44px] items-center justify-between rounded-lg border border-white/[0.08] bg-[#111114] px-3 text-[14px] font-medium text-[#ececee]"
            >
              <span>Hızlı Başlatıcı</span>
              <span className="font-mono-tabular text-[12px] text-[#787885]">⌘K</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
