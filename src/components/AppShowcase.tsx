import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Grid,
  Monitor,
  MousePointerClick,
  Search,
  Sliders,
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

type DeckAnatomyTab = 'touchpad' | 'deck' | 'monitor' | 'system';

const DECK_MODULES: {
  id: DeckAnatomyTab;
  label: string;
  headline: string;
  detail: string;
  specs: string[];
}[] = [
  {
    id: 'touchpad',
    label: 'Dokunmatik',
    headline: 'İvmeli imleç kontrolü ve tam klavye kısayolları',
    detail:
      'Telefon ekranını tek parmakla hassas trackpad’e, çift parmakla sağ tık ve akıcı kaydırma yüzeyine dönüştürür.',
    specs: ['Tek parmak imleç', 'Çift parmak kaydırma', 'F1–F12 ve anlık metin'],
  },
  {
    id: 'deck',
    label: 'Makro Deck',
    headline: 'Sürükle-bırak ızgarada çoklu profil otomasyonu',
    detail:
      'Kısayollar, uygulama başlatıcılar, OBS sahne geçişleri ve ses efektleri tek dokunuşla tetiklenir.',
    specs: ['Çoklu profil', '3×4 / 4×4 / 4×5 ızgara', 'OBS ve klavye makroları'],
  },
  {
    id: 'monitor',
    label: 'İkinci Ekran',
    headline: 'Canlı ekran yayını ve doğrudan dokunmatik kontrol',
    detail:
      'Bağlantıyı kesmeden monitör ve kalite profili değiştir, ekrana dokunarak doğrudan bilgisayarı yönet.',
    specs: ['Çoklu monitör geçişi', 'Canlı kalite profili', 'Tam ekran dokunmatik'],
  },
  {
    id: 'system',
    label: 'Sistem & QR',
    headline: 'Her bilgisayara özel izole QR oturumu ve canlı telemetri',
    detail:
      'NyxvionDecks.exe ile bilgisayarına özel QR/PIN üret; ses, medya, güç ve CPU/RAM durumunu anlık takip et.',
    specs: ['İzole QR + 6 haneli PIN', 'Windows .exe & Android .apk', 'Canlı CPU/RAM grafiği'],
  },
];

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
  const [anatomyTab, setAnatomyTab] = useState<DeckAnatomyTab>('touchpad');

  const showCatalogControls = apps.length > 1 || Boolean(searchQuery.trim());
  const visibleApps = filterApps(apps, {
    status: showCatalogControls ? filterStatus : 'all',
    query: searchQuery,
  });

  const filterTabs: { id: AppFilterStatus; label: string; count: number }[] = [
    { id: 'all', label: 'Tümü', count: counts.all },
    { id: 'active', label: 'Aktif', count: counts.active },
    { id: 'upcoming', label: 'Yakında', count: counts.upcoming },
  ];

  const activeModule = DECK_MODULES.find((m) => m.id === anatomyTab) ?? DECK_MODULES[0];

  const renderModuleIcon = (id: DeckAnatomyTab) => {
    switch (id) {
      case 'touchpad':
        return <MousePointerClick className="h-4 w-4" aria-hidden="true" />;
      case 'deck':
        return <Grid className="h-4 w-4" aria-hidden="true" />;
      case 'monitor':
        return <Monitor className="h-4 w-4" aria-hidden="true" />;
      case 'system':
        return <Sliders className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="uygulamalar"
      aria-labelledby="apps-heading"
      className="scroll-mt-16 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-white/[0.08]">
        {/* Architectural Header Row */}
        <div className="flex flex-col gap-5 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="apps-heading"
              className="text-[28px] font-semibold tracking-[-0.03em] text-[#ececee] sm:text-[34px]"
            >
              Uygulamalar
            </h2>
            <p className="mt-1.5 max-w-[54ch] text-[14.5px] text-[#a1a1aa]">
              Nyxvion çatısı altında yayında olan ürünler. Yeni servisler eklendikçe katalog
              otomatik genişler.
            </p>
          </div>

          {showCatalogControls ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#787885]"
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
          ) : (
            <div className="font-mono-tabular text-[12.5px] text-[#787885]">
              {counts.active} aktif servis yayında
            </div>
          )}
        </div>

        {/* Flagship Product Showcase */}
        {visibleApps.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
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
                      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#8b8b96]">
                        <span className="font-mono-tabular text-[#ececee]">{app.subdomain}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.roadmapStage}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.category}</span>
                      </div>

                      <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-[#ececee]">
                        {app.name}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#a1a1aa]">
                        {app.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5 text-[13.5px] text-[#d4d4d8]">
                        {app.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#ececee]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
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

                  {/* Right: Interactive 4-Module Product Anatomy (Zero Hero Duplication) */}
                  <div className="flex flex-col justify-between bg-[#0b0b0e] p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div
                        role="tablist"
                        aria-label="Nyxvion Decks modülleri"
                        className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#09090b] p-1 sm:grid-cols-4"
                      >
                        {DECK_MODULES.map((mod) => {
                          const active = mod.id === anatomyTab;
                          return (
                            <button
                              key={mod.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setAnatomyTab(mod.id)}
                              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                                active
                                  ? 'bg-[#ececee] text-[#09090b]'
                                  : 'text-[#a1a1aa] hover:text-[#ececee]'
                              }`}
                            >
                              {renderModuleIcon(mod.id)}
                              <span className="truncate">{mod.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0e0e12] p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 text-[12px] text-[#787885]">
                          <span>{activeModule.label}</span>
                          <span className="font-mono-tabular">deck.nyxvion.com</span>
                        </div>
                        <h4 className="mt-2.5 text-[19px] font-semibold tracking-[-0.02em] text-[#ececee]">
                          {activeModule.headline}
                        </h4>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#a1a1aa]">
                          {activeModule.detail}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/[0.07] pt-4 sm:grid-cols-3">
                          {activeModule.specs.map((spec) => (
                            <div
                              key={spec}
                              className="rounded-lg border border-white/[0.07] bg-[#09090b] px-3 py-2 text-[12.5px] text-[#d4d4d8]"
                            >
                              {spec}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[12.5px] text-[#787885]">
                      <span>Windows .EXE · Android .APK · Tarayıcı PWA</span>
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#ececee] hover:underline hover:underline-offset-4"
                      >
                        <span>İncele</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet Full-Width Expansion Strip */}
        <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#0c0c0f] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px]">
            <span className="font-mono-tabular text-[#ececee]">*.nyxvion.com</span>
            <span aria-hidden="true" className="text-[#52525b]">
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
