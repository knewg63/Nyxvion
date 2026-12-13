import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Command,
  Globe,
  Layers,
  MicOff,
  Play,
  Radio,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { NYXVION_LOGO_SRC, type NyxvionApp } from '../data/apps';

interface NyxvionHeroProps {
  apps: NyxvionApp[];
  onOpenPalette: () => void;
  onJumpSection: (sectionId: string) => void;
  onSuggestTool: () => void;
}

type NodeId = 'decks' | 'portal' | 'wildcard';

const STAGE_KEYS = [
  { id: 'mic', label: 'Mikrofon', keycap: 'M', note: 'media.mute · Mikrofon durumu değiştirildi' },
  { id: 'cam', label: 'Sahne', keycap: 'F2', note: 'obs.scene · Ana kamera sahnesine geçildi' },
  { id: 'rec', label: 'Kayıt', keycap: 'R', note: 'deck.execute · Ekran kaydı tetiklendi' },
  { id: 'play', label: 'Oynat', keycap: 'F8', note: 'media.action · Oynat / Duraklat' },
  { id: 'vol', label: 'Ses', keycap: 'F9', note: 'media.volume · Ana ses seviyesi güncellendi' },
  { id: 'web', label: 'Tarayıcı', keycap: 'F1', note: 'deck.url · deck.nyxvion.com açıldı' },
] as const;

export function NyxvionHero({
  apps,
  onOpenPalette,
  onJumpSection,
  onSuggestTool,
}: NyxvionHeroProps) {
  const [selectedNode, setSelectedNode] = useState<NodeId>('decks');
  const [activeKey, setActiveKey] = useState<string>('cam');
  const [deckNote, setDeckNote] = useState<string>('obs.scene · Ana kamera sahnesine geçildi');
  const [padPos, setPadPos] = useState({ x: 62, y: 44 });

  const primaryApp = apps[0];

  const renderKeyIcon = (id: (typeof STAGE_KEYS)[number]['id']) => {
    switch (id) {
      case 'mic':
        return <MicOff className="h-4 w-4" aria-hidden="true" />;
      case 'cam':
        return <Camera className="h-4 w-4" aria-hidden="true" />;
      case 'rec':
        return <Radio className="h-4 w-4" aria-hidden="true" />;
      case 'play':
        return <Play className="h-4 w-4" aria-hidden="true" />;
      case 'vol':
        return <Volume2 className="h-4 w-4" aria-hidden="true" />;
      case 'web':
        return <Globe className="h-4 w-4" aria-hidden="true" />;
    }
  };

  const handlePadMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((event.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(12, Math.min(88, Math.round(((event.clientY - rect.top) / rect.height) * 100)));
    setPadPos({ x, y });
    setDeckNote(`mouse.move · X ${Math.round(x * 19.2)} · Y ${Math.round(y * 10.8)}`);
  };

  const nodes: {
    id: NodeId;
    domain: string;
    title: string;
    state: string;
  }[] = [
    {
      id: 'decks',
      domain: primaryApp?.subdomain ?? 'deck.nyxvion.com',
      title: primaryApp?.name ?? 'Nyxvion Decks',
      state: 'Yayında',
    },
    {
      id: 'portal',
      domain: 'nyxvion.com',
      title: 'Nyxvion Ekosistemi',
      state: 'Ana Merkez',
    },
    {
      id: 'wildcard',
      domain: '*.nyxvion.com',
      title: 'Sıradaki Araç',
      state: 'Açık Slot',
    },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Overhead silver-white photographic studio light cone */}
      <div aria-hidden="true" className="nyx-studio-beam pointer-events-none absolute inset-0" />

      {/* Subtle architectural perspective geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 740"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.36]"
      >
        <defs>
          <radialGradient id="nyx-grid-fade" cx="50%" cy="14%" r="62%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="60%" stopColor="white" stopOpacity="0.28" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="nyx-grid-mask">
            <rect width="1440" height="740" fill="url(#nyx-grid-fade)" />
          </mask>
        </defs>
        <g mask="url(#nyx-grid-mask)" stroke="rgba(255,255,255,0.11)" strokeWidth="1" fill="none">
          <line x1="720" y1="-140" x2="140" y2="740" />
          <line x1="720" y1="-140" x2="430" y2="740" />
          <line x1="720" y1="-140" x2="720" y2="740" />
          <line x1="720" y1="-140" x2="1010" y2="740" />
          <line x1="720" y1="-140" x2="1300" y2="740" />
          <ellipse cx="720" cy="30" rx="360" ry="110" strokeOpacity="0.4" />
          <ellipse cx="720" cy="30" rx="620" ry="195" strokeOpacity="0.22" />
        </g>
      </svg>

      {/* Main Centered Architectural Rail */}
      <div className="relative z-10 mx-auto max-w-[1160px] border-x border-white/[0.08] px-4 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-20">
        {/* Centered Brand Emblem & Headline */}
        <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-24 w-24 rounded-full bg-white/[0.09] blur-2xl"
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
            className="nyx-display-ink mt-6 text-[clamp(2.35rem,5.2vw,4.3rem)] font-semibold leading-[1.04] tracking-[-0.042em] [text-wrap:balance]"
          >
            Tarayıcıda çalışan, donanım hassasiyetinde araçlar.
          </h1>

          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-[#a1a1aa] sm:text-[17px]">
            Nyxvion; kurulumsuz, düşük gecikmeli ve gizlilik odaklı web uygulamalarını tek bir
            Graphite mimarisinde bir araya getirir.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#uygulamalar"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#ececee] px-5 text-[14px] font-semibold whitespace-nowrap text-[#09090b] transition-colors duration-150 hover:bg-white"
            >
              <span>Ekosistemi Keşfet</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#0e0e11]/90 px-4 text-[13.5px] font-medium whitespace-nowrap text-[#d4d4d8] transition-colors duration-150 hover:border-white/[0.26] hover:bg-[#141418] hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-[#787885]" aria-hidden="true" />
              <span>Hızlı Başlatıcı</span>
              <kbd className="font-mono-tabular rounded border border-white/[0.1] bg-black/50 px-1.5 py-0.5 text-[11px] text-[#787885]">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>

        {/* Rising Interactive Ecosystem Stage — Domain Map + Live Preview */}
        <div
          data-testid="hero-nyxvion-stage"
          className="nyx-stage-frame mx-auto mt-12 max-w-[1000px] overflow-hidden rounded-2xl sm:mt-14"
        >
          {/* Monochrome Stage Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101014] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#a1a1aa]">
              <img
                src={NYXVION_LOGO_SRC}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-4 w-4 rounded-sm object-cover mix-blend-lighten"
              />
              <span className="font-mono-tabular text-[#ececee]">nyxvion.com</span>
              <span aria-hidden="true" className="text-[#52525b]">
                /
              </span>
              <span className="font-mono-tabular text-[#8b8b96]">
                {selectedNode === 'decks'
                  ? 'deck.nyxvion.com'
                  : selectedNode === 'portal'
                    ? 'ekosistem'
                    : 'yeni-arac'}
              </span>
            </div>

            <a
              href={primaryApp?.url ?? 'https://deck.nyxvion.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tabular inline-flex items-center gap-1 text-[12px] text-[#a1a1aa] transition-colors hover:text-[#ececee]"
            >
              <span>{primaryApp?.subdomain ?? 'deck.nyxvion.com'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-12 md:divide-x md:divide-y-0">
            {/* Left Rail: Nyxvion Domain Network */}
            <div className="flex flex-col justify-between bg-[#0c0c0f] p-4 sm:p-5 md:col-span-4">
              <div>
                <div className="px-2 pb-2.5 text-[11.5px] font-medium text-[#787885]">
                  Alan Adı Ağı
                </div>
                <div role="tablist" aria-label="Nyxvion alan adı düğümleri" className="space-y-1">
                  {nodes.map((node) => {
                    const active = selectedNode === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedNode(node.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                          active
                            ? 'bg-[#19191f] text-[#ececee] ring-1 ring-inset ring-white/[0.12]'
                            : 'text-[#a1a1aa] hover:bg-white/[0.03] hover:text-[#ececee]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium">{node.title}</div>
                          <div className="font-mono-tabular mt-0.5 truncate text-[11.5px] text-[#787885]">
                            {node.domain}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 text-[11.5px] ${
                            active ? 'text-[#ececee]' : 'text-[#6c6c78]'
                          }`}
                        >
                          {node.state}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-3.5 text-[12px] text-[#787885]">
                Yeni her Nyxvion aracı kendi alt alan adıyla bu ağa doğrudan eklenir.
              </div>
            </div>

            {/* Right Canvas: Live Interactive Surface for Selected Node */}
            <div className="bg-[#0a0a0d] p-5 sm:p-6 md:col-span-8">
              {selectedNode === 'decks' && (
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    {/* 6 Mechanical Macro Keys */}
                    <div className="sm:col-span-7">
                      <div className="mb-2.5 flex items-center justify-between text-[12px] text-[#787885]">
                        <span>Makro Yüzeyi</span>
                        <span className="font-mono-tabular">Dokunsal Önizleme</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {STAGE_KEYS.map((item) => {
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
                              className={`nyx-cap flex min-h-[70px] flex-col justify-between rounded-xl p-2.5 text-left ${
                                isLit ? 'nyx-cap-lit text-[#09090b]' : 'text-[#ececee]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                {renderKeyIcon(item.id)}
                                <span
                                  className={`font-mono-tabular text-[10px] ${
                                    isLit ? 'text-[#09090b]/65' : 'text-[#787885]'
                                  }`}
                                >
                                  {item.keycap}
                                </span>
                              </div>
                              <span className="text-[11.5px] font-semibold">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Precision Trackpad Strip */}
                    <div className="flex flex-col sm:col-span-5">
                      <div className="mb-2.5 flex items-center justify-between text-[12px] text-[#787885]">
                        <span>Dokunmatik Yüzey</span>
                        <span className="font-mono-tabular">
                          {padPos.x}, {padPos.y}
                        </span>
                      </div>
                      <div
                        onPointerMove={handlePadMove}
                        onPointerDown={(e) => {
                          handlePadMove(e);
                          setDeckNote('mouse.click · Sol tıklama gönderildi');
                        }}
                        className="nyx-pad-surface relative min-h-[148px] flex-1 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.09]"
                      >
                        <div
                          aria-hidden="true"
                          style={{ left: `${padPos.x}%` }}
                          className="pointer-events-none absolute inset-y-0 w-px bg-white/[0.06]"
                        />
                        <div
                          aria-hidden="true"
                          style={{ top: `${padPos.y}%` }}
                          className="pointer-events-none absolute inset-x-0 h-px bg-white/[0.06]"
                        />
                        <div
                          aria-hidden="true"
                          style={{ left: `${padPos.x}%`, top: `${padPos.y}%` }}
                          className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/85 bg-white/25"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Live Telemetry/Command Output Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-[12.5px]">
                    <span className="font-mono-tabular truncate text-[#a1a1aa]" aria-live="polite">
                      {deckNote}
                    </span>
                    <a
                      href={primaryApp?.url ?? 'https://deck.nyxvion.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#ececee] transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      <span>Nyxvion Decks'i Aç</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {selectedNode === 'portal' && (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[12px] text-[#787885]">
                      <Layers className="h-3.5 w-3.5 text-[#ececee]" aria-hidden="true" />
                      <span>Ortak Ekosistem Omurgası</span>
                    </div>
                    <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[#ececee]">
                      Tek çatı, tek tasarım dili.
                    </h2>
                    <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-[#a1a1aa]">
                      Nyxvion’un her aracı ayrı bir alt alan adında bağımsız çalışır ancak aynı koyu
                      Graphite arayüzünü, klavye alışkanlıklarını ve gizlilik yaklaşımını paylaşır.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-3.5">
                        <div className="text-[13px] font-medium text-[#ececee]">Kurulumsuz PWA</div>
                        <p className="mt-1 text-[12px] text-[#8b8b96]">
                          Bağlantıyı açtığınız anda masaüstü ve mobilde hazır.
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-3.5">
                        <div className="text-[13px] font-medium text-[#ececee]">Yerel Ağ Hızı</div>
                        <p className="mt-1 text-[12px] text-[#8b8b96]">
                          Hafif paket boyutu ve düşük gecikmeli anlık etkileşim.
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-3.5">
                        <div className="text-[13px] font-medium text-[#ececee]">Sıfır İzleyici</div>
                        <p className="mt-1 text-[12px] text-[#8b8b96]">
                          Reklam betiği, üçüncü parti takip veya zorunlu hesap yok.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-[12.5px]">
                    <span className="font-mono-tabular text-[#787885]">nyxvion.com</span>
                    <button
                      type="button"
                      onClick={() => onJumpSection('mimari')}
                      className="inline-flex items-center gap-1.5 font-medium text-[#ececee] hover:text-white hover:underline hover:underline-offset-4"
                    >
                      <span>Mimari İlkeleri İncele</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {selectedNode === 'wildcard' && (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[12px] text-[#787885]">
                      <Sparkles className="h-3.5 w-3.5 text-[#ececee]" aria-hidden="true" />
                      <span className="font-mono-tabular">*.nyxvion.com</span>
                    </div>
                    <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[#ececee]">
                      Sıradaki Nyxvion aracı şekilleniyor.
                    </h2>
                    <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-[#a1a1aa]">
                      Sahte veya yarım kalmış vitrin ürünleri yayınlamıyoruz. Bir sonraki araç gerçek
                      bir ihtiyacı sade ve hızlı şekilde çözdüğünde kendi alt alan adıyla burada
                      yerini alır.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-[12.5px]">
                    <span className="text-[#8b8b96]">
                      Günlük akışında eksikliğini hissettiğin bir araç fikrin mi var?
                    </span>
                    <button
                      type="button"
                      onClick={onSuggestTool}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#ececee] px-3.5 text-[13px] font-semibold text-[#09090b] transition-colors hover:bg-white"
                    >
                      <span>Yeni Araç Öner</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
