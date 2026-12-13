import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { NyxvionApp } from '../data/apps';
import {
  type ContactFormValues,
  type ContactTopic,
  validateContactForm,
} from '../utils/portalLogic';

interface SubmittedEntry extends ContactFormValues {
  id: string;
  submittedAt: string;
}

interface ContactSectionProps {
  apps: NyxvionApp[];
  prefillSubject: string;
  prefillTopic: ContactTopic;
  prefillVersion: number;
}

const STORAGE_KEY = 'nyxvion_portal_submissions_v1';

const TOPIC_OPTIONS: { id: ContactTopic; label: string }[] = [
  { id: 'tool_idea', label: 'Yeni Araç Önerisi' },
  { id: 'feedback', label: 'Geri Bildirim' },
  { id: 'contact', label: 'İletişim' },
];

function loadSavedSubmissions(): SubmittedEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  apps,
  prefillSubject,
  prefillTopic,
  prefillVersion,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    topic: 'tool_idea',
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedEntry, setSubmittedEntry] = useState<SubmittedEntry | null>(null);
  const [recentSubmissions, setRecentSubmissions] = useState<SubmittedEntry[]>(() =>
    typeof window !== 'undefined' ? loadSavedSubmissions() : [],
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefillVersion === 0) return;
    setSubmittedEntry(null);
    setValues((prev) => ({
      ...prev,
      topic: prefillTopic,
      subject: prefillSubject,
    }));
  }, [prefillSubject, prefillTopic, prefillVersion]);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const now = new Date();
    const entry: SubmittedEntry = {
      topic: values.topic,
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim() || 'Genel',
      message: values.message.trim(),
      id: `NYX-${now.getTime().toString().slice(-5)}`,
      submittedAt: now.toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const nextHistory = [entry, ...recentSubmissions].slice(0, 5);
    setRecentSubmissions(nextHistory);
    setSubmittedEntry(entry);
    setErrors({});

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota restrictions
    }
  };

  const handleReset = () => {
    setSubmittedEntry(null);
    setValues({
      topic: 'tool_idea',
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('iletisim@nyxvion.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = (entry: SubmittedEntry) => {
    const subject = encodeURIComponent(`[Nyxvion] ${entry.subject}`);
    const body = encodeURIComponent(
      `Gönderen: ${entry.name} (${entry.email})\n\n${entry.message}`,
    );
    return `mailto:iletisim@nyxvion.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      aria-label="Yol Haritası ve İletişim"
      className="border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-white/[0.08]">
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Column: Roadmap Domain Ledger + Direct Email */}
          <div
            id="yol-haritasi"
            className="scroll-mt-20 flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#ececee] sm:text-[30px]">
                Yol Haritası
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#a1a1aa]">
                Nyxvion alan adı dizini ve yayındaki servislerin güncel durumu.
              </p>

              <ul className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                <li className="flex items-center justify-between gap-3 py-3 text-[13.5px]">
                  <div>
                    <div className="font-medium text-[#ececee]">Nyxvion Portal</div>
                    <div className="font-mono-tabular text-[12px] text-[#787885]">nyxvion.com</div>
                  </div>
                  <span className="text-[12px] text-[#787885]">Ana Merkez</span>
                </li>

                {apps.map((app) => (
                  <li
                    key={app.id}
                    className="flex items-center justify-between gap-3 py-3 text-[13.5px]"
                  >
                    <div>
                      <div className="font-medium text-[#ececee]">{app.name}</div>
                      <div className="font-mono-tabular text-[12px] text-[#787885]">
                        {app.subdomain}
                      </div>
                    </div>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#ececee] hover:underline hover:underline-offset-4"
                    >
                      <span>{app.roadmapStage}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}

                <li className="flex items-center justify-between gap-3 py-3 text-[13.5px]">
                  <div>
                    <div className="font-medium text-[#a1a1aa]">Sıradaki Nyxvion Aracı</div>
                    <div className="font-mono-tabular text-[12px] text-[#6c6c78]">*.nyxvion.com</div>
                  </div>
                  <span className="text-[12px] text-[#787885]">Önerilere Açık</span>
                </li>
              </ul>

              <div className="mt-6">
                <div className="text-[12px] text-[#787885]">Doğrudan iletişim</div>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href="mailto:iletisim@nyxvion.com"
                    className="font-mono-tabular text-[14px] font-medium text-[#ececee] transition-colors hover:text-white"
                  >
                    iletisim@nyxvion.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="E-posta adresini kopyala"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.1] px-2.5 text-[12px] text-[#a1a1aa] transition-colors hover:border-white/[0.22] hover:text-[#ececee]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#ececee]" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {recentSubmissions.length > 0 && (
              <div className="mt-7 border-t border-white/[0.08] pt-4">
                <div className="text-[12px] text-[#787885]">Son yerel kayıtlar</div>
                <ul className="mt-2 space-y-1.5">
                  {recentSubmissions.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-[12.5px] text-[#a1a1aa]"
                    >
                      <span className="truncate text-[#d4d4d8]">{item.subject}</span>
                      <span className="font-mono-tabular shrink-0 text-[11.5px] text-[#787885]">
                        {item.id} · {item.submittedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Compact Contact & Tool Suggestion Form */}
          <div
            id="iletisim"
            className="scroll-mt-20 bg-[#0b0b0e] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#ececee] sm:text-[30px]">
                  İletişim ve Öneri
                </h2>
                <p className="mt-1 text-[14px] text-[#a1a1aa]">
                  Yeni araç önerisi veya aktif servisler için geri bildirim paylaşın.
                </p>
              </div>
            </div>

            {submittedEntry ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start gap-4 border-t border-white/[0.08] pt-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.14] bg-[#141418] text-[#ececee]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <div className="font-mono-tabular text-[12px] text-[#787885]">
                    Kaydedildi · {submittedEntry.id} · {submittedEntry.submittedAt}
                  </div>
                  <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-[#ececee]">
                    Teşekkürler, {submittedEntry.name}.
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#a1a1aa]">
                    Notunuz bu tarayıcıya kaydedildi. Dilerseniz tek tıkla e-posta uygulamanızda
                    açarak doğrudan <span className="font-mono-tabular text-[#ececee]">iletisim@nyxvion.com</span>{' '}
                    adresine iletebilirsiniz.
                  </p>
                </div>

                <div className="w-full rounded-lg border border-white/[0.07] bg-[#09090b] p-3.5 text-[13.5px]">
                  <div className="text-[12px] text-[#787885]">Konu · {submittedEntry.subject}</div>
                  <p className="mt-1 text-[#d4d4d8]">{submittedEntry.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildMailtoHref(submittedEntry)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#ececee] px-4 text-[13px] font-semibold text-[#09090b] transition-colors hover:bg-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>E-posta ile Gönder</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-9 items-center rounded-lg border border-white/[0.12] bg-[#141418] px-4 text-[13px] font-medium text-[#ececee] transition-colors hover:border-white/[0.24]"
                  >
                    Yeni Mesaj Yaz
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Topic Selector */}
                <div
                  role="group"
                  aria-label="Başvuru türü seçimi"
                  className="inline-flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#09090b] p-1"
                >
                  {TOPIC_OPTIONS.map((opt) => {
                    const selected = values.topic === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleFieldChange('topic', opt.id)}
                        className={`h-8 rounded-md px-3 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                          selected
                            ? 'bg-[#ececee] text-[#09090b]'
                            : 'text-[#a1a1aa] hover:text-[#ececee]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-medium text-[#d4d4d8]"
                    >
                      Adınız
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Örn. Deniz Kaya"
                      className={`mt-1.5 h-10 w-full rounded-lg border bg-[#09090b] px-3.5 text-[13.5px] text-[#ececee] placeholder:text-[#6c6c78] transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-[#f87171]/70 focus:border-[#f87171]'
                          : 'border-white/[0.09] focus:border-white/[0.28]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 text-[12px] text-[#fca5a5]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-medium text-[#d4d4d8]"
                    >
                      E-posta Adresiniz
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="ornek@alanadi.com"
                      className={`mt-1.5 h-10 w-full rounded-lg border bg-[#09090b] px-3.5 text-[13.5px] text-[#ececee] placeholder:text-[#6c6c78] transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-[#f87171]/70 focus:border-[#f87171]'
                          : 'border-white/[0.09] focus:border-white/[0.28]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-[12px] text-[#fca5a5]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[12.5px] font-medium text-[#d4d4d8]"
                  >
                    Konu veya Alt Alan Adı{' '}
                    <span className="font-normal text-[#787885]">(İsteğe bağlı)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="Örn. deck.nyxvion.com veya yeni araç fikri"
                    className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.09] bg-[#09090b] px-3.5 text-[13.5px] text-[#ececee] placeholder:text-[#6c6c78] transition-colors focus:border-white/[0.28] focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-medium text-[#d4d4d8]"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Önerdiğiniz aracın hangi sorunu çözeceğini veya geri bildiriminizi kısaca anlatın..."
                    className={`mt-1.5 w-full resize-y rounded-lg border bg-[#09090b] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#ececee] placeholder:text-[#6c6c78] transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-[#f87171]/70 focus:border-[#f87171]'
                        : 'border-white/[0.09] focus:border-white/[0.28]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1 text-[12px] text-[#fca5a5]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] text-[#787885]">
                    Üçüncü taraflarla paylaşılmaz; dilediğinde e-posta ile de iletebilirsin.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#ececee] px-5 text-[13.5px] font-semibold whitespace-nowrap text-[#09090b] transition-colors duration-150 hover:bg-white"
                  >
                    Kaydet ve Devam Et
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
