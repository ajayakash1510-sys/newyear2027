import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AtmosphereCanvas,
  AtmosphereHandle,
} from './components/AtmosphereCanvas';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { LetterSection } from './components/LetterSection';
import { MemorySpotlight } from './components/MemorySpotlight';
import { Navigation } from './components/Navigation';
import { OpeningScreen } from './components/OpeningScreen';
import { CombinedMemory, PhotoLightbox } from './components/PhotoLightbox';
import { SectionDivider } from './components/SectionDivider';
import { WelcomeSection } from './components/WelcomeSection';
import { WishesSection } from './components/WishesSection';
import { MEMORY_IMAGES, MemoryImageAsset } from './config/images';
import { SITE_CONTENT } from './config/siteContent';

const SECTION_IDS = [
  'welcome',
  'memory-1',
  'wishes',
  'memory-2',
  'letter',
  'memory-3',
  'surprise',
];

export default function App() {
  const atmosphereRef = useRef<AtmosphereHandle | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isExitingOpening, setIsExitingOpening] = useState(false);
  const [inFinale, setInFinale] = useState(false);
  const [activeSection, setActiveSection] = useState('welcome');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync document title from creator config
  useEffect(() => {
    document.title = SITE_CONTENT.meta.websiteTitle;
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    if (!hasEntered || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasEntered]);

  // Only populated photos participate in the fullscreen lightbox
  const populatedMemories = useMemo<CombinedMemory[]>(() => {
    const entries: CombinedMemory[] = [
      { asset: MEMORY_IMAGES.memory1, text: SITE_CONTENT.memories.memory1 },
      { asset: MEMORY_IMAGES.memory2, text: SITE_CONTENT.memories.memory2 },
      { asset: MEMORY_IMAGES.memory3, text: SITE_CONTENT.memories.memory3 },
    ];
    return entries.filter((item) => Boolean(item.asset.src.trim()));
  }, []);

  const handleOpenLightbox = useCallback(
    (assetId: MemoryImageAsset['id']) => {
      const idx = populatedMemories.findIndex(
        (item) => item.asset.id === assetId,
      );
      if (idx >= 0) setLightboxIndex(idx);
    },
    [populatedMemories],
  );

  const handleEnter = useCallback(() => {
    setIsExitingOpening(true);
    atmosphereRef.current?.launchBurst({ count: 3, intensity: 'grand' });
    atmosphereRef.current?.launchHeartWave(8);

    window.setTimeout(() => {
      setHasEntered(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 680);
  }, []);

  const handleCelebrate = useCallback(() => {
    const el = document.getElementById('surprise');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      atmosphereRef.current?.launchBurst({ count: 4, intensity: 'grand' });
      atmosphereRef.current?.launchHeartWave(10);
    }, 450);
  }, []);

  const handleEnterFinale = useCallback(() => {
    setInFinale(true);
    atmosphereRef.current?.launchBurst({ count: 2, intensity: 'grand' });
  }, []);

  const handleLeaveFinale = useCallback(() => {
    setInFinale(false);
  }, []);

  const handleLaunchFireworks = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 5, intensity: 'grand' });
    atmosphereRef.current?.launchHeartWave(12);
  }, []);

  const handleOpenLetter = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 2, intensity: 'gentle' });
    atmosphereRef.current?.launchHeartWave(10);
  }, []);

  const handleWishSelect = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 1, intensity: 'gentle' });
  }, []);

  const handleReplay = useCallback(() => {
    setInFinale(false);
    setHasEntered(false);
    setIsExitingOpening(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const skyMode = !hasEntered ? 'opening' : inFinale ? 'finale' : 'story';

  return (
    <div className="midnight-ambient-bg relative min-h-screen w-full text-[#F8F6F1]">
      {/* Persistent ambient starfield, dust, hearts & fireworks canvas */}
      <AtmosphereCanvas ref={atmosphereRef} mode={skyMode} showAmbientHearts />

      {/* Opening magical welcome screen */}
      {!hasEntered && (
        <OpeningScreen isExiting={isExitingOpening} onEnter={handleEnter} />
      )}

      {/* Main continuous storytelling experience */}
      <div
        className={`relative z-10 transition-opacity duration-1000 ${
          hasEntered ? 'opacity-100' : 'pointer-events-none h-screen overflow-hidden opacity-0'
        }`}
      >
        <Navigation
          visible={hasEntered}
          activeSection={activeSection}
          onCelebrate={handleCelebrate}
        />

        <main>
          {/* 1. Personal Welcome Message */}
          <WelcomeSection />

          <SectionDivider />

          {/* 2. Photograph 1 — A memory from 2026 */}
          <MemorySpotlight
            sectionId="memory-1"
            memoryNumber="01"
            asset={MEMORY_IMAGES.memory1}
            text={SITE_CONTENT.memories.memory1}
            onOpenLightbox={handleOpenLightbox}
          />

          <SectionDivider />

          {/* 3. Personal New Year Wishes */}
          <WishesSection onWishSelect={handleWishSelect} />

          <SectionDivider />

          {/* 4. Photograph 2 — A moment worth remembering */}
          <MemorySpotlight
            sectionId="memory-2"
            memoryNumber="02"
            asset={MEMORY_IMAGES.memory2}
            text={SITE_CONTENT.memories.memory2}
            onOpenLightbox={handleOpenLightbox}
          />

          <SectionDivider />

          {/* 5. Special Message — Interactive Envelope & Letter */}
          <LetterSection onOpenLetter={handleOpenLetter} />

          <SectionDivider />

          {/* 6. Photograph 3 — Carrying memories into 2027 */}
          <MemorySpotlight
            sectionId="memory-3"
            memoryNumber="03"
            asset={MEMORY_IMAGES.memory3}
            text={SITE_CONTENT.memories.memory3}
            onOpenLightbox={handleOpenLightbox}
          />

          <SectionDivider />

          {/* 7. Final Surprise — Welcoming 2027 */}
          <FinalSurpriseSection
            onEnterFinale={handleEnterFinale}
            onLeaveFinale={handleLeaveFinale}
            onLaunchFireworks={handleLaunchFireworks}
            onReplay={handleReplay}
          />
        </main>
      </div>

      {/* Fullscreen lightbox viewer for populated memories */}
      <PhotoLightbox
        items={populatedMemories}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
