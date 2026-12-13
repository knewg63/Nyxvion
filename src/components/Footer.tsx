import { ArrowUpRight } from 'lucide-react';
import { NYXVION_LOGO_SRC, type NyxvionApp } from '../data/apps';

interface FooterProps {
  activeApps: NyxvionApp[];
}

export function Footer({ activeApps }: FooterProps) {
  return (
    <footer className="bg-[#09090b]">
      <div className="mx-auto max-w-[1160px] border-x border-white/[0.08] px-6 py-10 sm:px-8 sm:py-11">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#ececee]">
            <img
              src={NYXVION_LOGO_SRC}
              alt="Nyxvion logosu"
              referrerPolicy="no-referrer"
              className="h-6 w-6 shrink-0 rounded object-cover mix-blend-lighten"
            />
            <span>
              Nyxvion <span aria-hidden="true" className="text-[#52525b]">·</span>{' '}
              <span className="font-mono-tabular font-normal text-[#a1a1aa]">nyxvion.com</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]">
            {activeApps.map((app) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tabular inline-flex items-center gap-1 whitespace-nowrap text-[#a1a1aa] transition-colors hover:text-[#ececee]"
              >
                <span>{app.subdomain}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-[12.5px] text-[#787885] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nyxvion. Tüm hakları saklıdır.</p>
          <nav aria-label="Altbilgi bağlantıları" className="flex flex-wrap items-center gap-5">
            <a href="#uygulamalar" className="transition-colors hover:text-[#ececee]">
              Uygulamalar
            </a>
            <a href="#mimari" className="transition-colors hover:text-[#ececee]">
              Mimari
            </a>
            <a href="#yol-haritasi" className="transition-colors hover:text-[#ececee]">
              Yol Haritası
            </a>
            <a href="#iletisim" className="transition-colors hover:text-[#ececee]">
              İletişim
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
