const PRINCIPLES = [
  {
    id: 'pwa',
    title: 'Kurulumsuz PWA',
    description:
      'Bağlantıyı açtığınız anda çalışır; indirme, mağaza onayı veya ağır güncelleme paketleri gerektirmez.',
    diagram: (
      <svg viewBox="0 0 80 44" fill="none" className="h-11 w-20" aria-hidden="true">
        <rect x="4" y="6" width="72" height="32" rx="4" stroke="rgba(255,255,255,0.22)" />
        <line x1="4" y1="15" x2="76" y2="15" stroke="rgba(255,255,255,0.14)" />
        <path d="M36 27 L41 22 L46 27" stroke="#ececee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="41" y1="22" x2="41" y2="33" stroke="#ececee" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'latency',
    title: 'Düşük Gecikme',
    description:
      'Yerel ağ öncelikli veri akışı ve yalın arayüz katmanıyla tarayıcı içinde masaüstü çevikliği sunar.',
    diagram: (
      <svg viewBox="0 0 80 44" fill="none" className="h-11 w-20" aria-hidden="true">
        <line x1="6" y1="22" x2="74" y2="22" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 3" />
        <polyline
          points="8,22 26,22 33,10 41,34 49,17 55,22 72,22"
          stroke="#ececee"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'privacy',
    title: 'Gizlilik Odaklı',
    description:
      'Üçüncü parti analiz izleyicileri, reklam betikleri veya zorunlu hesap duvarları olmadan çalışır.',
    diagram: (
      <svg viewBox="0 0 80 44" fill="none" className="h-11 w-20" aria-hidden="true">
        <circle cx="40" cy="22" r="16" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
        <rect x="34" y="20" width="12" height="9" rx="2" stroke="#ececee" strokeWidth="1.5" />
        <path d="M37 20 V17 A3 3 0 0 1 43 17 V20" stroke="#ececee" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'system',
    title: 'Tek Tasarım Sistemi',
    description:
      'Tüm Nyxvion ürünleri aynı koyu Graphite yüzeylerini, klavye alışkanlıklarını ve tipografik dengeyi paylaşır.',
    diagram: (
      <svg viewBox="0 0 80 44" fill="none" className="h-11 w-20" aria-hidden="true">
        <rect x="8" y="8" width="28" height="28" rx="3" stroke="rgba(255,255,255,0.22)" />
        <rect x="42" y="8" width="30" height="12" rx="3" stroke="#ececee" strokeWidth="1.4" />
        <rect x="42" y="24" width="30" height="12" rx="3" stroke="rgba(255,255,255,0.22)" />
      </svg>
    ),
  },
];

export function StudioSection() {
  return (
    <section
      id="mimari"
      aria-labelledby="architecture-heading"
      className="scroll-mt-16 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] border-x border-white/[0.08]">
        {/* Architectural Section Header */}
        <div className="flex flex-col gap-2 border-b border-white/[0.08] p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <h2
            id="architecture-heading"
            className="text-[28px] font-semibold tracking-[-0.025em] text-[#ececee] sm:text-[34px]"
          >
            Yaklaşım ve Mimari
          </h2>
          <p className="max-w-[46ch] text-[14.5px] text-[#a1a1aa]">
            Her Nyxvion aracı aynı dört temel mühendislik ilkesi üzerine inşa edilir.
          </p>
        </div>

        {/* 4-Column Flush Architectural Hairline Strip */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between p-6 sm:p-8 ${
                idx === 1 || idx === 3 ? 'sm:border-l sm:border-white/[0.08] lg:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-white/[0.08] lg:border-t-0' : ''}`}
            >
              <div className="mb-6">{item.diagram}</div>
              <div>
                <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#ececee]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#a1a1aa]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
