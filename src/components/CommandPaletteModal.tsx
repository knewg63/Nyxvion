import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react';
import type { NyxvionApp } from '../data/apps';
import { normalizeTurkish } from '../utils/portalLogic';

interface PaletteCommand {
  id: string;
  title: string;
  meta: string;
  subtitle: string;
  shortcut: string;
  externalUrl?: string;
  action: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  apps: NyxvionApp[];
  onClose: () => void;
  onJumpSection: (sectionId: string) => void;
}

export function CommandPaletteModal({
  open,
  apps,
  onClose,
  onJumpSection,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('studio');
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const appItems: PaletteCommand[] = apps.map((app) => ({
      id: app.id,
      title: app.name,
      meta: app.statusLabel,
      subtitle: app.subdomain,
      shortcut: app.shortcut,
      externalUrl: app.url,
      action: () => {
        onJumpSection(`app-${app.id}`);
        onClose();
      },
    }));

    return [
      {
        id: 'mimari',
        title: 'Yaklaşım ve Mimari',
        meta: 'İlkeler',
        subtitle: 'nyxvion.com/#mimari · PWA, hız ve gizlilik',
        shortcut: 'M',
        action: () => {
          onJumpSection('mimari');
          onClose();
        },
      },
      ...appItems,
      {
        id: 'roadmap',
        title: 'Yol Haritası',
        meta: 'Ekosistem',
        subtitle: 'nyxvion.com/#yol-haritasi',
        shortcut: 'Y',
        action: () => {
          onJumpSection('yol-haritasi');
          onClose();
        },
      },
      {
        id: 'contact',
        title: 'İletişim ve Yeni Araç Önerisi',
        meta: 'Portal',
        subtitle: 'nyxvion.com/#iletisim',
        shortcut: '⌘.',
        action: () => {
          onJumpSection('iletisim');
          onClose();
        },
      },
    ];
  }, [apps, onClose, onJumpSection]);

  const filtered = useMemo(() => {
    const normalized = normalizeTurkish(query);
    if (!normalized) return commands;
    return commands.filter((cmd) =>
      normalizeTurkish(`${cmd.title} ${cmd.meta} ${cmd.subtitle}`).includes(normalized),
    );
  }, [commands, query]);

  const activeCommand = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    const index = filtered.findIndex((item) => item.id === activeCommand?.id);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedId(filtered[(index + 1) % filtered.length].id);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedId(filtered[(index - 1 + filtered.length) % filtered.length].id);
    } else if (event.key === 'Enter' && activeCommand) {
      event.preventDefault();
      activeCommand.action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nyxvion Başlatıcı komut paleti"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nyx-stage-frame w-full max-w-xl overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#8b8b96]" aria-hidden="true" />
          <label htmlFor="modal-launcher-input" className="sr-only">
            Nyxvion Başlatıcı araması
          </label>
          <input
            ref={inputRef}
            id="modal-launcher-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Bölüm, proje veya alan adı ara..."
            className="min-w-0 flex-1 bg-transparent text-[14.5px] text-[#ececee] placeholder:text-[#767682] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Başlatıcıyı kapat"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#8b8b96] hover:bg-white/[0.06] hover:text-[#ececee]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[320px] overflow-y-auto bg-[#0c0c0e] p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-[13.5px] text-[#a1a1aa]">
              “{query}” ile eşleşen komut bulunamadı.
            </div>
          ) : (
            <ul role="listbox" aria-label="Başlatıcı sonuçları" className="space-y-1">
              {filtered.map((cmd) => {
                const selected = activeCommand?.id === cmd.id;
                return (
                  <li key={cmd.id} role="option" aria-selected={selected}>
                    <div
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors ${
                        selected
                          ? 'bg-[#1b1b20] text-[#ececee] ring-1 ring-inset ring-white/[0.12]'
                          : 'text-[#a1a1aa] hover:bg-white/[0.04]'
                      }`}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedId(cmd.id)}
                        onClick={cmd.action}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#ececee]">
                          <span className="truncate">{cmd.title}</span>
                          <span aria-hidden="true" className="text-[#5f5f69]">
                            ·
                          </span>
                          <span className="text-[12px] font-normal text-[#8b8b96]">{cmd.meta}</span>
                        </div>
                        <div className="font-mono-tabular mt-0.5 truncate text-[11.5px] text-[#8b8b96]">
                          {cmd.subtitle}
                        </div>
                      </button>

                      <div className="flex shrink-0 items-center gap-2">
                        {cmd.externalUrl && (
                          <a
                            href={cmd.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-7 items-center gap-1 rounded-md bg-[#ececee] px-2.5 text-[11.5px] font-semibold text-[#09090b] hover:bg-white"
                          >
                            <span>Aç</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        <span className="font-mono-tabular text-[11px] text-[#767682]">
                          {cmd.shortcut}
                        </span>
                        {selected && (
                          <CornerDownLeft className="h-3.5 w-3.5 text-[#ececee]" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#111113] px-4 py-2.5 text-[11.5px] text-[#8b8b96]">
          <span>Nyxvion Başlatıcı</span>
          <span className="font-mono-tabular">↑↓ gezin · Enter seç · Esc kapat</span>
        </div>
      </div>
    </div>
  );
}
