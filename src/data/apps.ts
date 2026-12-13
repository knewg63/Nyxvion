export type AppStatus = 'active' | 'upcoming';

export type AppPreviewType = 'decks';

export interface NyxvionApp {
  id: string;
  name: string;
  subdomain: string;
  url: string;
  status: AppStatus;
  statusLabel: string;
  roadmapStage: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  shortcut: string;
  previewType: AppPreviewType;
}

export interface ArchitecturePrinciple {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const NYXVION_LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_f3maz4f3maz4f3ma_5ef79ce6.jpeg';

/**
 * Nyxvion uygulama kataloğu.
 * İleride yeni bir alt alan adı eklendiğinde bu diziye tek bir kayıt eklemeniz
 * yeterlidir; Başlatıcı, Vitrin, Yol Haritası ve Altbilgi otomatik güncellenir.
 */
export const NYXVION_APPS: NyxvionApp[] = [
  {
    id: 'decks',
    name: 'Nyxvion Decks',
    subdomain: 'deck.nyxvion.com',
    url: 'https://deck.nyxvion.com',
    status: 'active',
    statusLabel: 'Aktif',
    roadmapStage: 'Yayında',
    category: 'Kontrol ve Ekran',
    tagline: 'Kablosuz makro deck, dokunmatik yüzey ve canlı ikinci ekran.',
    description:
      'Dokunmatik yüzey, özelleştirilebilir makro deck, canlı ikinci ekran ve tarayıcı kontrol konsolu. Yerel ağ üzerinden kurulumsuz çalışır.',
    highlights: [
      'Özelleştirilebilir makro tuşları',
      'Çoklu dokunmatik yüzey',
      'Canlı ikinci ekran akışı',
    ],
    shortcut: '⌘1',
    previewType: 'decks',
  },
];

export const ARCHITECTURE_PRINCIPLES: ArchitecturePrinciple[] = [
  {
    index: '01',
    title: 'Kurulumsuz PWA Mimarisi',
    summary: 'Bağlantıyı açın ve doğrudan kullanmaya başlayın.',
    detail:
      'Her Nyxvion aracı tarayıcıda anında çalışır; kurulum sihirbazı, uygulama mağazası onayı veya güncelleme bekleme süresi olmadan ana ekrana eklenebilir.',
  },
  {
    index: '02',
    title: 'Düşük Gecikme ve Hafif Paketler',
    summary: 'Gereksiz betik yükü olmadan anlık yanıt süresi.',
    detail:
      'Yerel ağ WebSocket akışları, akıllı önbellekleme ve minimal bağımlılık yaklaşımı sayesinde klavye ve dokunmatik etkileşimler gecikmesiz hissedilir.',
  },
  {
    index: '03',
    title: 'Gizlilik Odaklı Tasarım',
    summary: 'İzleyici betikler, reklam ağları ve hesap duvarı yok.',
    detail:
      'Kullanım verileriniz analiz servislerine satılmaz. Mümkün olan her araçta durum ve veriler yalnızca kendi yerel ağınızda ve tarayıcınızda kalır.',
  },
  {
    index: '04',
    title: 'Tek Tasarım Sistemi: Graphite',
    summary: 'Tüm alt alan adlarında tutarlı koyu arayüz dili.',
    detail:
      'Aynı kontrast ölçeği, aynı klavye alışkanlıkları ve yüksek okunabilirlik sunan tipografiyle tüm Nyxvion araçları tek bir bütün gibi hissettirir.',
  },
];
