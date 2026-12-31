import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AtmosphereCanvas,
  AtmosphereHandle,
} from './components/AtmosphereCanvas';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { LetterSection } from './components/LetterSection';
import { MemorySpotlight } from './components/MemorySpotlight';
import { OpeningScreen } from './components/OpeningScreen';
import { CombinedMemory, PhotoLightbox } from './components/PhotoLightbox';
import { SlideControls } from './components/SlideControls';
import { WelcomeSection } from './components/WelcomeSection';
import { WishesSection } from './components/WishesSection';
import { MEMORY_IMAGES, MemoryImageAsset } from './config/images';
import { SITE_CONTENT } from './config/siteContent';

const SLIDE_IDS = [
  'opening',
  'welcome',
  'memory-1',
  'wishes',
  'memory-2',
  'letter',
  'memory-3',
  'surprise',
] as const;

type SlideId = (typeof SLIDE_IDS)[number];

export default function App() {
  const atmosphereRef = useRef<AtmosphereHandle | null>(null);
  const slideViewportRef = useRef<HTMLDivElement | null>(null);
  const restartTimerRef = useRef<number | null>(null);

  const [sessionKey, setSessionKey] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isExitingOpening, setIsExitingOpening] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [finaleRestartReady, setFinaleRestartReady] = useState(false);

  const activeSlideId: SlideId = SLIDE_IDS[slideIndex];
  const hasEntered = slideIndex > 0;
  const inFinale = activeSlideId === 'surprise';
  const totalSlides = SLIDE_IDS.length;
  const showNextButton = hasEntered && slideIndex < totalSlides - 1;

  // Sync document title from creator config
  useEffect(() => {
    document.title = SITE_CONTENT.meta.websiteTitle;
  }, []);

  // Reset inner slide scroll position whenever the active slide changes
  useEffect(() => {
    if (slideViewportRef.current) {
      slideViewportRef.current.scrollTop = 0;
    }
  }, [slideIndex]);

  // Clear pending restart reveal timer on unmount
  useEffect(() => {
    return () => {
      if (restartTimerRef.current !== null) {
        window.clearTimeout(restartTimerRef.current);
      }
    };
  }, []);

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
    if (isExitingOpening) return;
    setIsExitingOpening(true);
    atmosphereRef.current?.launchBurst({ count: 3, intensity: 'grand' });
    atmosphereRef.current?.launchHeartWave(8);

    window.setTimeout(() => {
      setSlideIndex(1);
      setIsExitingOpening(false);
    }, 680);
  }, [isExitingOpening]);

  const handleNext = useCallback(() => {
    if (slideIndex === 0) {
      handleEnter();
      return;
    }
    if (slideIndex >= totalSlides - 1) return;
    setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [slideIndex, totalSlides, handleEnter]);

  const handleEnterFinale = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 3, intensity: 'grand' });
    atmosphereRef.current?.launchHeartWave(10);

    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
    }
    // Reveal restart button only after the finale fireworks sequence has played
    restartTimerRef.current = window.setTimeout(() => {
      setFinaleRestartReady(true);
    }, 2600);
  }, []);

  const handleLeaveFinale = useCallback(() => {
    // Forward-only slideshow; sky mode is derived from activeSlideId
  }, []);

  const handleLaunchFireworks = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 5, intensity: 'grand' });
    atmosphereRef.current?.launchHeartWave(12);
    if (!finaleRestartReady) {
      if (restartTimerRef.current !== null) {
        window.clearTimeout(restartTimerRef.current);
      }
      restartTimerRef.current = window.setTimeout(() => {
        setFinaleRestartReady(true);
      }, 1800);
    }
  }, [finaleRestartReady]);

  const handleOpenLetter = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 2, intensity: 'gentle' });
    atmosphereRef.current?.launchHeartWave(10);
  }, []);

  const handleWishSelect = useCallback(() => {
    atmosphereRef.current?.launchBurst({ count: 1, intensity: 'gentle' });
  }, []);

  const handleReplay = useCallback(() => {
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    setFinaleRestartReady(false);
    setLightboxIndex(null);
    setIsExitingOpening(false);
    setSlideIndex(0);
    setSessionKey((k) => k + 1);
  }, []);

  // Desktop forward-only keyboard navigation (ignored inside inputs or open modals)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (lightboxIndex !== null) return;
      if (document.querySelector('[role="dialog"]')) return;

      const active = document.activeElement as HTMLElement | null;
      if (active) {
        const tag = active.tagName.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          active.isContentEditable
        ) {
          return;
        }
      }

      e.preventDefault();
      handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext]);

  const skyMode = !hasEntered ? 'opening' : inFinale ? 'finale' : 'story';

  const renderActiveSlide = () => {
    switch (activeSlideId) {
      case 'welcome':
        return <WelcomeSection />;
      case 'memory-1':
        return (
          <MemorySpotlight
            sectionId="memory-1"
            memoryNumber="01"
            asset={MEMORY_IMAGES.memory1}
            text={SITE_CONTENT.memories.memory1}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'wishes':
        return <WishesSection onWishSelect={handleWishSelect} />;
      case 'memory-2':
        return (
          <MemorySpotlight
            sectionId="memory-2"
            memoryNumber="02"
            asset={MEMORY_IMAGES.memory2}
            text={SITE_CONTENT.memories.memory2}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'letter':
        return <LetterSection onOpenLetter={handleOpenLetter} />;
      case 'memory-3':
        return (
          <MemorySpotlight
            sectionId="memory-3"
            memoryNumber="03"
            asset={MEMORY_IMAGES.memory3}
            text={SITE_CONTENT.memories.memory3}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'surprise':
        return (
          <FinalSurpriseSection
            onEnterFinale={handleEnterFinale}
            onLeaveFinale={handleLeaveFinale}
            onLaunchFireworks={handleLaunchFireworks}
            onReplay={handleReplay}
            showRestart={finaleRestartReady}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="midnight-ambient-bg relative h-[100dvh] w-full overflow-hidden text-[#F8F6F1]">
      {/* Persistent ambient starfield, dust, hearts & fireworks canvas */}
      <AtmosphereCanvas ref={atmosphereRef} mode={skyMode} showAmbientHearts />

      {/* Slide 0: Opening magical welcome screen */}
      {!hasEntered && (
        <OpeningScreen
          key={`opening-${sessionKey}`}
          isExiting={isExitingOpening}
          onEnter={handleEnter}
        />
      )}

      {/* Slides 1–7: Forward-only full-screen presentation experience */}
      {hasEntered && (
        <div className="relative z-10 flex h-full w-full flex-col">
          <main
            ref={slideViewportRef}
            className="h-full w-full overflow-y-auto overflow-x-hidden pb-24 pt-6 sm:pt-8"
          >
            <div className="flex min-h-full w-full flex-col items-center justify-center">
              <div
                key={`${sessionKey}-${activeSlideId}`}
                className="animate-slide-forward w-full"
              >
                {renderActiveSlide()}
              </div>
            </div>
          </main>

          {showNextButton && <SlideControls onNext={handleNext} />}
        </div>
      )}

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
