import { ARCHITECTURE_PRINCIPLES } from '../data/apps';

function PrincipleDiagram({ index }: { index: string }) {
  switch (index) {
    case '01':
      return (
        <svg viewBox="0 0 96 48" fill="none" className="h-12 w-24" aria-hidden="true">
          <rect x="4" y="6" width="88" height="36" rx="5" stroke="rgba(255,255,255,0.22)" />
          <line x1="4" y1="16" x2="92" y2="16" stroke="rgba(255,255,255,0.12)" />
          <circle cx="12" cy="11" r="1.5" fill="rgba(255,255,255,0.35)" />
          <circle cx="18" cy="11" r="1.5" fill="rgba(255,255,255,0.22)" />
          <path
            d="M42 30 L48 24 L54 30"
            stroke="#ececee"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="48"
            y1="24"
            x2="48"
            y2="36"
            stroke="#ececee"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 96 48" fill="none" className="h-12 w-24" aria-hidden="true">
          <line
            x1="6"
            y1="24"
            x2="90"
            y2="24"
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="2 4"
          />
          <polyline
            points="8,24 28,24 36,10 46,38 56,16 64,24 88,24"
            stroke="#ececee"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="24" r="2.2" fill="#ececee" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 96 48" fill="none" className="h-12 w-24" aria-hidden="true">
          <circle
            cx="48"
            cy="24"
            r="18"
            stroke="rgba(255,255,255,0.16)"
            strokeDasharray="3 3"
          />
          <circle cx="48" cy="24" r="11" stroke="rgba(255,255,255,0.1)" />
          <rect x="42" y="22" width="12" height="9" rx="2" stroke="#ececee" strokeWidth="1.5" />
          <path d="M45 22 V19 A3 3 0 0 1 51 19 V22" stroke="#ececee" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 96 48" fill="none" className="h-12 w-24" aria-hidden="true">
          <rect x="10" y="8" width="32" height="32" rx="4" stroke="rgba(255,255,255,0.22)" />
          <rect x="48" y="8" width="38" height="14" rx="4" stroke="#ececee" strokeWidth="1.4" />
          <rect x="48" y="26" width="38" height="14" rx="4" stroke="rgba(255,255,255,0.22)" />
          <line x1="18" y1="24" x2="34" y2="24" stroke="rgba(255,255,255,0.28)" />
        </svg>
      );
  }
}

export function StudioSection() {
  return (
    <section
      id="mimari"
      aria-labelledby="architecture-heading"
      className="scroll-mt-16 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-white/[0.08]">
        {/* Section Header */}
        <div className="flex flex-col gap-2.5 border-b border-white/[0.08] p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <h2
            id="architecture-heading"
            className="text-[28px] font-semibold tracking-[-0.03em] text-[#ececee] sm:text-[34px]"
          >
            Yaklaşım ve Mimari
          </h2>
          <p className="max-w-[46ch] text-[14.5px] text-[#a1a1aa]">
            Her Nyxvion ürünü aynı dört mühendislik ve tasarım standardıyla geliştirilir.
          </p>
        </div>

        {/* 4-Column Flush Architectural Strip */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {ARCHITECTURE_PRINCIPLES.map((item, idx) => (
            <div
              key={item.index}
              className={`nyx-cell-sheen flex flex-col justify-between p-6 sm:p-7 ${
                idx === 1 || idx === 3 ? 'sm:border-l sm:border-white/[0.08] lg:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-white/[0.08] lg:border-t-0' : ''}`}
            >
              <div className="mb-7">
                <PrincipleDiagram index={item.index} />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#ececee]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#a1a1aa]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
