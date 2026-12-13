import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Command,
  MicOff,
  Play,
  Radio,
  Search,
} from 'lucide-react';
import { NYXVION_LOGO_SRC, type NyxvionApp } from '../data/apps';
import { normalizeTurkish } from '../utils/portalLogic';

interface NyxvionHeroProps {
  apps: NyxvionApp[];
  onOpenPalette: () => void;
  onJumpSection: (sectionId: string) => void;
}

type StageMode = 'launcher' | 'decks';

interface StageItem {
  id: string;
  title: string;
  meta: string;
  path: string;
  summary: string;
  details: string[];
  sectionId: string;
  externalUrl?: string;
}

const DECK_KEYS = [
  { id: 'mic', label: 'Mikrofon', keycap: 'M', note: 'Mikrofon sesi kapatıldı' },
  { id: 'cam', label: 'Sahne', keycap: 'F2', note: 'Yayın sahnesi değiştirildi' },
  { id: 'rec', label: 'Kayıt', keycap: 'R', note: 'Ekran kaydı başlatıldı' },
  { id: 'play', label: 'Oynat', keycap: 'F8', note: 'Medya akışı aktif' },
] as const;

export function NyxvionHero({
  apps,
  onOpenPalette,
  onJumpSection,
}: NyxvionHeroProps) {
  const [stageMode, setStageMode] = useState<StageMode>('launcher');
  const [query, setQuery] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string>('decks');

  // Interactive Decks preview state inside Stage Mode 2
  const [activeKey, setActiveKey] = useState<string>('mic');
  const [deckNote, setDeckNote] = useState<string>('Bir tuşa dokunun veya yüzeyde gezinin');
  const [padPos, setPadPos] = useState({ x: 56, y: 44 });

  const stageItems = useMemo<StageItem[]>(() => {
    const appEntries: StageItem[] = apps.map((app) => ({
      id: app.id,
      title: app.name,
      meta: app.statusLabel,
      path: app.subdomain,
      summary: app.description,
      details: app.highlights,
      sectionId: `app-${app.id}`,
      externalUrl: app.url,
    }));

    return [
      ...appEntries,
      {
        id: 'mimari',
        title: 'Yaklaşım ve Mimari',
        meta: 'İlkeler',
        path: 'nyxvion.com/#mimari',
        summary:
          'Tüm Nyxvion araçları kurulumsuz PWA mimarisi, düşük gecikme ve gizlilik odaklı ortak Graphite diliyle geliştirilir.',
        details: [
          'Bağlantıyı açtığınız anda hazır',
          'Üçüncü parti izleyici ve reklam yok',
          'Ortak koyu Graphite tasarım sistemi',
        ],
        sectionId: 'mimari',
      },
      {
        id: 'yol-haritasi',
        title: 'Alan Adı Dizini',
        meta: 'Ekosistem',
        path: 'nyxvion.com/#yol-haritasi',
        summary:
          'Her yeni Nyxvion aracı kendi sade alt alan adıyla yayına alınır ve doğrudan ana portal kataloğuna eklenir.',
        details: [
          'nyxvion.com · Ana Portal',
          'deck.nyxvion.com · Yayında',
          '*.nyxvion.com · Yeni araçlara açık',
        ],
        sectionId: 'yol-haritasi',
      },
      {
        id: 'iletisim',
        title: 'Yeni Araç Öner',
        meta: 'İletişim',
        path: 'nyxvion.com/#iletisim',
        summary:
          'Bir sonraki Nyxvion web aracı için fikrinizi paylaşın veya aktif servisler hakkında doğrudan geri bildirim iletin.',
        details: [
          'Doğrudan ürün önerisi formu',
          'iletisim@nyxvion.com',
          'Hızlı doğrulamalı kayıt',
        ],
        sectionId: 'iletisim',
      },
    ];
  }, [apps]);

  const filteredItems = useMemo(() => {
    const normalized = normalizeTurkish(query);
    if (!normalized) return stageItems;
    return stageItems.filter((item) =>
      normalizeTurkish(`${item.title} ${item.meta} ${item.path} ${item.summary}`).includes(
        normalized,
      ),
    );
  }, [stageItems, query]);

  const activeItem =
    filteredItems.find((item) => item.id === selectedItemId) ?? filteredItems[0] ?? null;

  const renderDeckIcon = (id: (typeof DECK_KEYS)[number]['id']) => {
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

  const handlePadMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((event.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(10, Math.min(90, Math.round(((event.clientY - rect.top) / rect.height) * 100)));
    setPadPos({ x, y });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Overhead silver-white photographic studio light cone */}
      <div
        aria-hidden="true"
        className="nyx-studio-beam pointer-events-none absolute inset-0"
      />

      {/* Precision architectural perspective light lines (pure crisp monochrome SVG) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.42]"
      >
        <defs>
          <radialGradient id="nyx-grid-fade" cx="50%" cy="18%" r="64%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="65%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="nyx-grid-mask">
            <rect width="1440" height="760" fill="url(#nyx-grid-fade)" />
          </mask>
        </defs>
        <g mask="url(#nyx-grid-mask)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none">
          {/* Subtle architectural perspective rays from top vanishing point */}
          <line x1="720" y1="-120" x2="120" y2="760" />
          <line x1="720" y1="-120" x2="360" y2="760" />
          <line x1="720" y1="-120" x2="560" y2="760" />
          <line x1="720" y1="-120" x2="720" y2="760" />
          <line x1="720" y1="-120" x2="880" y2="760" />
          <line x1="720" y1="-120" x2="1080" y2="760" />
          <line x1="720" y1="-120" x2="1320" y2="760" />
          {/* Concentric studio horizon arcs */}
          <ellipse cx="720" cy="40" rx="340" ry="110" strokeOpacity="0.45" />
          <ellipse cx="720" cy="40" rx="560" ry="185" strokeOpacity="0.3" />
          <ellipse cx="720" cy="40" rx="790" ry="265" strokeOpacity="0.2" />
        </g>
      </svg>

      {/* Main Centered Architectural Container aligned to the 1200px vertical rails */}
      <div className="relative z-10 mx-auto max-w-[1200px] border-x border-white/[0.08] px-4 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
        {/* Centered Brand Emblem + Monumental Headline */}
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          {/* Unboxed Official Nyxvion Emblem bathed in top light */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-20 rounded-full bg-white/[0.09] blur-2xl"
            />
            <img
              src={NYXVION_LOGO_SRC}
              alt="Nyxvion resmi logosu"
              referrerPolicy="no-referrer"
              className="relative h-12 w-12 rounded-xl object-cover mix-blend-lighten sm:h-14 sm:w-14"
            />
          </div>

          <h1
            id="hero-heading"
            className="nyx-display-ink mt-5 text-[clamp(2.35rem,5.4vw,4.35rem)] font-semibold leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
          >
            Hızlı, sade ve kurulumsuz web araçları.
          </h1>

          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-relaxed text-[#a1a1aa] sm:text-[17px]">
            Nyxvion, doğrudan tarayıcıda çalışan odaklanmış web uygulamalarını tek bir tasarım
            dilinde birleştirir.
          </p>

          {/* Clean Focused Action Pair */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#uygulamalar"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#ececee] px-5 text-[14px] font-semibold whitespace-nowrap text-[#09090b] transition-colors duration-150 hover:bg-white"
            >
              <span>Uygulamaları Keşfet</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#0e0e11]/90 px-4 text-[13.5px] font-medium whitespace-nowrap text-[#d4d4d8] transition-colors duration-150 hover:border-white/[0.26] hover:bg-[#141418] hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-[#8b8b96]" aria-hidden="true" />
              <span>Başlatıcı</span>
              <kbd className="font-mono-tabular rounded border border-white/[0.1] bg-black/50 px-1.5 py-0.5 text-[11px] text-[#8b8b96]">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>

        {/* Rising Interactive Nyxvion Portal Stage */}
        <div
          data-testid="hero-nyxvion-stage"
          className="nyx-stage-frame mx-auto mt-10 max-w-[980px] overflow-hidden rounded-2xl sm:mt-12"
        >
          {/* Monochrome Stage Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101014] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#a1a1aa]">
              <img
                src={NYXVION_LOGO_SRC}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-4 w-4 rounded-sm object-cover mix-blend-lighten"
              />
              <span className="font-mono-tabular text-[#d4d4d8]">nyxvion.com</span>
              <span aria-hidden="true" className="text-[#5f5f69]">
                /
              </span>
              <span>{stageMode === 'launcher' ? 'başlatıcı' : 'deck.nyxvion.com'}</span>
            </div>

            <div
              role="tablist"
              aria-label="Nyxvion sahne görünümü"
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#09090b] p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'launcher'}
                onClick={() => setStageMode('launcher')}
                className={`h-7 rounded-md px-3 text-[12px] font-medium whitespace-nowrap transition-colors ${
                  stageMode === 'launcher'
                    ? 'bg-[#ececee] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:text-[#ececee]'
                }`}
              >
                Başlatıcı
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'decks'}
                onClick={() => setStageMode('decks')}
                className={`h-7 rounded-md px-3 text-[12px] font-medium whitespace-nowrap transition-colors ${
                  stageMode === 'decks'
                    ? 'bg-[#ececee] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:text-[#ececee]'
                }`}
              >
                Nyxvion Decks
              </button>
            </div>
          </div>

          {/* Stage Content */}
          {stageMode === 'launcher' ? (
            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-12 md:divide-x md:divide-y-0">
              {/* Left Pane: Live Filterable Command List */}
              <div className="flex flex-col md:col-span-6">
                <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-3">
                  <Search className="h-4 w-4 shrink-0 text-[#7e7e8a]" aria-hidden="true" />
                  <label htmlFor="hero-stage-search" className="sr-only">
                    Nyxvion ekosisteminde ara
                  </label>
                  <input
                    id="hero-stage-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Uygulama, alt alan adı veya bölüm ara..."
                    className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#ececee] placeholder:text-[#767682] focus:outline-none"
                  />
                </div>

                <div className="p-2">
                  {filteredItems.length === 0 ? (
                    <div className="px-3 py-8 text-center text-[13px] text-[#8b8b96]">
                      “{query}” için sonuç bulunamadı.
                    </div>
                  ) : (
                    <ul role="listbox" aria-label="Nyxvion hızlı erişim listesi" className="space-y-0.5">
                      {filteredItems.map((item) => {
                        const isSelected = activeItem?.id === item.id;
                        return (
                          <li key={item.id} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onMouseEnter={() => setSelectedItemId(item.id)}
                              onFocus={() => setSelectedItemId(item.id)}
                              onClick={() => {
                                setSelectedItemId(item.id);
                                onJumpSection(item.sectionId);
                              }}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? 'bg-[#1a1a1f] text-[#ececee]'
                                  : 'text-[#a1a1aa] hover:bg-white/[0.03] hover:text-[#ececee]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="truncate text-[13.5px] font-medium text-[#ececee]">
                                  {item.title}
                                </div>
                                <div className="font-mono-tabular truncate text-[11.5px] text-[#7e7e8a]">
                                  {item.path}
                                </div>
                              </div>
                              <span className="shrink-0 text-[12px] text-[#8b8b96]">
                                {item.meta}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Right Pane: Contextual Detail Inspector */}
              <div className="flex flex-col justify-between bg-[#0b0b0e] p-5 md:col-span-6">
                {activeItem ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#8b8b96]">
                        <span className="font-mono-tabular">{activeItem.path}</span>
                        <span>{activeItem.meta}</span>
                      </div>
                      <h2 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#ececee]">
                        {activeItem.title}
                      </h2>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#a1a1aa]">
                        {activeItem.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3.5 text-[13px] text-[#d4d4d8]">
                        {activeItem.details.map((line) => (
                          <li key={line} className="flex items-center gap-2">
                            <span aria-hidden="true" className="text-[#767682]">
                              —
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                      {activeItem.externalUrl ? (
                        <a
                          href={activeItem.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#ececee] px-3.5 text-[13px] font-semibold whitespace-nowrap text-[#09090b] transition-colors hover:bg-white"
                        >
                          <span>Servise Git</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => onJumpSection(activeItem.sectionId)}
                        className="inline-flex h-9 items-center rounded-lg border border-white/[0.12] px-3.5 text-[13px] font-medium whitespace-nowrap text-[#ececee] transition-colors hover:border-white/[0.24] hover:bg-white/[0.04]"
                      >
                        Bölüme İlerle
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center py-10 text-[13.5px] text-[#8b8b96]">
                    İncelemek için soldan bir öğe seçin.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Stage Mode 2: Live Interactive Nyxvion Decks Preview */
            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-12 md:divide-x md:divide-y-0">
              <div className="p-5 md:col-span-7">
                <div className="flex items-center justify-between text-[12px] text-[#8b8b96]">
                  <span>Makro Yüzeyi</span>
                  <span className="font-mono-tabular">4 tuş önizlemesi</span>
                </div>
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {DECK_KEYS.map((item) => {
                    const isLit = activeKey === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isLit}
                        onClick={() => {
                          setActiveKey(item.id);
                          setDeckNote(item.note);
                        }}
                        className={`nyx-cap flex min-h-[76px] flex-col justify-between rounded-xl p-3 text-left ${
                          isLit ? 'nyx-cap-lit text-[#09090b]' : 'text-[#ececee]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          {renderDeckIcon(item.id)}
                          <span
                            className={`font-mono-tabular text-[10.5px] ${
                              isLit ? 'text-[#09090b]/70' : 'text-[#8b8b96]'
                            }`}
                          >
                            {item.keycap}
                          </span>
                        </div>
                        <span className="text-[12px] font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[12.5px]">
                  <span className="truncate text-[#a1a1aa]" aria-live="polite">
                    {deckNote}
                  </span>
                  <a
                    href="https://deck.nyxvion.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular inline-flex shrink-0 items-center gap-1 text-[#ececee] hover:underline"
                  >
                    <span>deck.nyxvion.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0b0b0e] p-5 md:col-span-5">
                <div className="flex items-center justify-between text-[12px] text-[#8b8b96]">
                  <span>Dokunmatik Yüzey</span>
                  <span className="font-mono-tabular">
                    {padPos.x}, {padPos.y}
                  </span>
                </div>
                <div
                  onPointerMove={handlePadMove}
                  onPointerDown={(e) => {
                    handlePadMove(e);
                    setDeckNote('Dokunmatik yüzey tıklaması algılandı');
                  }}
                  className="nyx-pad-surface relative mt-3 h-[126px] cursor-crosshair overflow-hidden rounded-xl border border-white/[0.08]"
                >
                  <div
                    aria-hidden="true"
                    style={{ left: `${padPos.x}%`, top: `${padPos.y}%` }}
                    className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-white/25"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
