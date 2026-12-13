import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  MicOff,
  Play,
  Radio,
  Search,
  X,
} from 'lucide-react';
import type { NyxvionApp } from '../data/apps';
import {
  type AppCounts,
  type AppFilterStatus,
  filterApps,
} from '../utils/portalLogic';

interface AppShowcaseProps {
  apps: NyxvionApp[];
  counts: AppCounts;
  filterStatus: AppFilterStatus;
  searchQuery: string;
  highlightedAppId: string | null;
  onFilterStatusChange: (status: AppFilterStatus) => void;
  onSearchQueryChange: (query: string) => void;
  onSuggestTool: () => void;
}

const MINI_DECK_KEYS = [
  { id: 'mic', label: 'Mikrofon', keycap: 'M', feedback: 'Mikrofon durumu değiştirildi' },
  { id: 'cam', label: 'Sahne', keycap: 'F2', feedback: 'Yayın sahnesi değiştirildi' },
  { id: 'rec', label: 'Kayıt', keycap: 'R', feedback: 'Ekran kaydı tetiklendi' },
  { id: 'play', label: 'Oynat', keycap: 'F8', feedback: 'Medya oynatılıyor' },
] as const;

export function AppShowcase({
  apps,
  counts,
  filterStatus,
  searchQuery,
  highlightedAppId,
  onFilterStatusChange,
  onSearchQueryChange,
  onSuggestTool,
}: AppShowcaseProps) {
  const [activeKey, setActiveKey] = useState<string>('play');
  const [deckNote, setDeckNote] = useState<string>('Etkileşimli makro önizlemesi');

  const visibleApps = filterApps(apps, {
    status: filterStatus,
    query: searchQuery,
  });

  const filterTabs: { id: AppFilterStatus; label: string; count: number }[] = [
    { id: 'all', label: 'Tümü', count: counts.all },
    { id: 'active', label: 'Aktif', count: counts.active },
    { id: 'upcoming', label: 'Yakında', count: counts.upcoming },
  ];

  const isUpcomingEmpty = filterStatus === 'upcoming' && !searchQuery.trim();

  const renderIcon = (id: (typeof MINI_DECK_KEYS)[number]['id']) => {
    switch (id) {
      case 'mic':
        return <MicOff className="h-4 w-4" aria-hidden="true" />;
      case 'cam':
        return <Camera className="h-4 w-4" aria-hidden="true" />;
      case 'rec':
        return <Radio className="h-4 w-4" aria-hidden="true" />;
      case 'play':
        return <Play className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="uygulamalar"
      aria-labelledby="apps-heading"
      className="scroll-mt-16 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] border-x border-white/[0.08]">
        {/* Architectural Header Row + Catalog Filter Bar */}
        <div className="flex flex-col gap-5 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="apps-heading"
              className="text-[28px] font-semibold tracking-[-0.025em] text-[#ececee] sm:text-[34px]"
            >
              Uygulamalar
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#a1a1aa]">
              Nyxvion çatısı altında yayında olan tüm web servisleri.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#7e7e8a]"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search-input" className="sr-only">
                Uygulama kataloğunda ara
              </label>
              <input
                id="catalog-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Uygulama veya alan adı ara..."
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#0e0e11] pl-10 pr-9 text-[13.5px] text-[#ececee] placeholder:text-[#767682] transition-colors focus:border-white/[0.24] focus:outline-none sm:w-[240px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchQueryChange('')}
                  aria-label="Katalog aramasını temizle"
                  className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded text-[#8b8b96] hover:text-[#ececee]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Uygulama durumu filtresi"
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0e0e11] p-1"
            >
              {filterTabs.map((tab) => {
                const isActive = filterStatus === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onFilterStatusChange(tab.id)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#ececee] text-[#09090b]'
                        : 'text-[#a1a1aa] hover:text-[#ececee]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono-tabular text-[11.5px] ${
                        isActive ? 'text-[#09090b]/70' : 'text-[#767682]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flush Architectural Product Band */}
        {visibleApps.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            {isUpcomingEmpty ? (
              <>
                <p className="text-[16px] font-medium text-[#ececee]">
                  Şu anda yakında listesinde duyurulmuş bir araç yok.
                </p>
                <p className="mt-2 max-w-md text-[14px] text-[#a1a1aa]">
                  İlk aktif servisimiz Nyxvion Decks yayında. Bir sonraki Nyxvion aracı için
                  fikrinizi iletebilirsiniz.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onSuggestTool}
                    className="inline-flex h-10 items-center rounded-lg bg-[#ececee] px-4 text-[13.5px] font-semibold text-[#09090b] transition-colors hover:bg-white"
                  >
                    Yeni Araç Öner
                  </button>
                  <button
                    type="button"
                    onClick={() => onFilterStatusChange('all')}
                    className="inline-flex h-10 items-center rounded-lg border border-white/[0.12] px-4 text-[13.5px] font-medium text-[#ececee] transition-colors hover:border-white/[0.24]"
                  >
                    Tüm Uygulamaları Göster
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-[16px] font-medium text-[#ececee]">
                  “{searchQuery}” ile eşleşen uygulama bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onFilterStatusChange('all');
                    onSearchQueryChange('');
                  }}
                  className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#ececee] px-4 text-[13.5px] font-semibold text-[#09090b] transition-colors hover:bg-white"
                >
                  Filtreleri Sıfırla
                </button>
              </>
            )}
          </div>
        ) : (
          <div data-testid="apps-bento-grid" className="divide-y divide-white/[0.08]">
            {visibleApps.map((app) => {
              const isHighlighted = highlightedAppId === app.id;
              return (
                <article
                  key={app.id}
                  id={`app-${app.id}`}
                  className={`scroll-mt-20 grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0 ${
                    isHighlighted ? 'bg-white/[0.02]' : ''
                  }`}
                >
                  {/* Left: Editorial Product Specification */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-2 text-[12.5px] text-[#8b8b96]">
                        <span className="font-mono-tabular text-[#d4d4d8]">{app.subdomain}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#ececee]">{app.statusLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.category}</span>
                      </div>

                      <h3 className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#ececee]">
                        {app.name}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#a1a1aa]">
                        {app.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-[13.5px] text-[#d4d4d8]">
                        {app.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span aria-hidden="true" className="text-[#767682]">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#ececee] px-4 text-[13.5px] font-semibold whitespace-nowrap text-[#09090b] transition-colors hover:bg-white"
                      >
                        <span>{app.subdomain}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Flush Interactive Macro Deck Surface */}
                  <div className="flex flex-col justify-between bg-[#0b0b0e] p-6 sm:p-8 lg:col-span-7">
                    <div className="flex items-center justify-between text-[12.5px] text-[#8b8b96]">
                      <span>Canlı Makro Önizlemesi</span>
                      <span className="font-mono-tabular">deck.nyxvion.com</span>
                    </div>

                    <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {MINI_DECK_KEYS.map((item) => {
                        const isLit = activeKey === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={isLit}
                            onClick={() => {
                              setActiveKey(item.id);
                              setDeckNote(item.feedback);
                            }}
                            className={`nyx-cap flex min-h-[88px] flex-col justify-between rounded-xl p-3.5 text-left ${
                              isLit ? 'nyx-cap-lit text-[#09090b]' : 'text-[#ececee]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              {renderIcon(item.id)}
                              <span
                                className={`font-mono-tabular text-[11px] ${
                                  isLit ? 'text-[#09090b]/70' : 'text-[#8b8b96]'
                                }`}
                              >
                                {item.keycap}
                              </span>
                            </div>
                            <span className="text-[12.5px] font-semibold">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-4 text-[12.5px]">
                      <span className="truncate text-[#a1a1aa]" aria-live="polite">
                        {deckNote}
                      </span>
                      <span className="font-mono-tabular shrink-0 text-[12px] text-[#7e7e8a]">
                        PWA · Yerel Ağ
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet Full-Width Catalog Expansion Strip */}
        <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#0c0c0f] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px]">
            <span className="font-mono-tabular text-[#ececee]">*.nyxvion.com</span>
            <span aria-hidden="true" className="text-[#5f5f69]">
              ·
            </span>
            <span className="text-[#a1a1aa]">
              Yeni Nyxvion araçları hazırlandıkça aynı tasarım sistemiyle burada yayınlanır.
            </span>
          </div>
          <button
            type="button"
            onClick={onSuggestTool}
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-[13.5px] font-medium whitespace-nowrap text-[#ececee] transition-colors hover:text-white hover:underline hover:underline-offset-4 sm:self-auto"
          >
            <span>Yeni Araç Öner</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
