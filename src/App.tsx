import { useEffect, useMemo, useState } from 'react';
import { NYXVION_APPS } from './data/apps';
import {
  type AppFilterStatus,
  type ContactTopic,
  getAppCounts,
} from './utils/portalLogic';
import { Header } from './components/Header';
import { NyxvionHero } from './components/NyxvionHero';
import { AppShowcase } from './components/AppShowcase';
import { StudioSection } from './components/StudioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPaletteModal } from './components/CommandPaletteModal';

export default function App() {
  const [filterStatus, setFilterStatus] = useState<AppFilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedAppId, setHighlightedAppId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<{
    subject: string;
    topic: ContactTopic;
    version: number;
  }>({
    subject: '',
    topic: 'tool_idea',
    version: 0,
  });

  const counts = useMemo(() => getAppCounts(NYXVION_APPS), []);
  const activeApps = useMemo(
    () => NYXVION_APPS.filter((app) => app.status === 'active'),
    [],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleJumpSection = (sectionId: string) => {
    if (sectionId.startsWith('app-')) {
      setFilterStatus('all');
      setSearchQuery('');
      const appId = sectionId.replace('app-', '');
      setHighlightedAppId(appId);
      window.setTimeout(() => {
        setHighlightedAppId((cur) => (cur === appId ? null : cur));
      }, 2200);
    }

    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleSuggestTool = () => {
    setContactPrefill((prev) => ({
      subject: '',
      topic: 'tool_idea',
      version: prev.version + 1,
    }));
    handleJumpSection('iletisim');
  };

  return (
    <div id="top" className="min-h-screen bg-[#09090b] text-[#ececee]">
      <Header onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        {/* Centered Studio-Lit Architectural Hero + Live Ecosystem Stage */}
        <NyxvionHero
          apps={NYXVION_APPS}
          onOpenPalette={() => setPaletteOpen(true)}
          onJumpSection={handleJumpSection}
          onSuggestTool={handleSuggestTool}
        />

        {/* Flagship Product Showcase & Interactive Module Anatomy */}
        <AppShowcase
          apps={NYXVION_APPS}
          counts={counts}
          filterStatus={filterStatus}
          searchQuery={searchQuery}
          highlightedAppId={highlightedAppId}
          onFilterStatusChange={setFilterStatus}
          onSearchQueryChange={setSearchQuery}
          onSuggestTool={handleSuggestTool}
        />

        {/* Architectural Principles Strip */}
        <StudioSection />

        {/* Roadmap Domain Ledger + Compact Contact & Suggestion Form */}
        <ContactSection
          apps={NYXVION_APPS}
          prefillSubject={contactPrefill.subject}
          prefillTopic={contactPrefill.topic}
          prefillVersion={contactPrefill.version}
        />
      </main>

      <Footer activeApps={activeApps} />

      <CommandPaletteModal
        open={paletteOpen}
        apps={NYXVION_APPS}
        onClose={() => setPaletteOpen(false)}
        onJumpSection={handleJumpSection}
      />
    </div>
  );
}
