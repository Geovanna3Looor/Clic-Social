import { useEffect, useState } from 'react';
import { CatalogPreviewModal } from './components/CatalogPreviewModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlanesSection } from './components/PlanesSection';
import { ProcesoSection } from './components/ProcesoYQuienesSection';
import { PruebaGratisSection } from './components/PruebaGratisSection';
import { QuienesSomosSection } from './components/QuienesSomosSection';
import { ReelVideoStudio } from './components/ReelVideoStudio';
import { ServiciosShowcase } from './components/ServiciosShowcase';
import { NicheExample, NicheId, PricingPlan } from './data/clicSocialData';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [selectedNiche, setSelectedNiche] = useState<NicheId>('ropa');
  const [heroViewMode, setHeroViewMode] = useState<'antes' | 'despues'>('despues');
  const [catalogModalNiche, setCatalogModalNiche] =
    useState<NicheExample | null>(null);
  const [selectedPlanId, setSelectedPlanId] =
    useState<PricingPlan['id']>('plus');
  const [includeWebAddon, setIncludeWebAddon] = useState(false);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    if (musicPlaying) {
      soundEngine.stopMusic();
      setMusicPlaying(false);
    } else {
      const started = soundEngine.startMusic();
      setMusicPlaying(started);
    }
  };

  const handleChoosePlan = (planId: PricingPlan['id'], withWeb: boolean) => {
    setSelectedPlanId(planId);
    setIncludeWebAddon(withWeb);
  };

  const handleToggleFlip = (planId: PricingPlan['id']) => {
    setFlippedMap((prev) => ({ ...prev, [planId]: !prev[planId] }));
  };

  const handleRequestWebFromCatalog = () => {
    setSelectedPlanId('web_only');
    setIncludeWebAddon(false);
    const el = document.getElementById('prueba-gratis');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen clic-bg-canvas text-white flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          selectedNiche={selectedNiche}
          onSelectNiche={setSelectedNiche}
          onOpenCatalog={setCatalogModalNiche}
          viewMode={heroViewMode}
          onChangeViewMode={setHeroViewMode}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <QuienesSomosSection />

        <ServiciosShowcase
          selectedNiche={selectedNiche}
          onSelectNiche={setSelectedNiche}
          onOpenCatalog={setCatalogModalNiche}
        />

        <ReelVideoStudio
          selectedNiche={selectedNiche}
          onSelectNiche={setSelectedNiche}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <PlanesSection
          selectedNiche={selectedNiche}
          selectedPlanId={selectedPlanId}
          includeWebAddon={includeWebAddon}
          flippedMap={flippedMap}
          onToggleFlip={handleToggleFlip}
          onToggleWebAddon={() => setIncludeWebAddon((prev) => !prev)}
          onChoosePlan={handleChoosePlan}
          onOpenCatalog={setCatalogModalNiche}
        />

        <ProcesoSection />

        <PruebaGratisSection
          selectedNiche={selectedNiche}
          selectedPlanId={selectedPlanId}
          includeWebAddon={includeWebAddon}
        />
      </main>

      <Footer />

      <CatalogPreviewModal
        niche={catalogModalNiche}
        onClose={() => setCatalogModalNiche(null)}
        onRequestWeb={handleRequestWebFromCatalog}
      />
    </div>
  );
}
