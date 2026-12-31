import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONTENT } from '../config/siteContent';

interface NavigationProps {
  visible: boolean;
  activeSection: string;
  onCelebrate: () => void;
}

const NAV_ITEMS = [
  { id: 'welcome', labelKey: 'welcome' as const },
  { id: 'memory-1', labelKey: 'memories' as const },
  { id: 'wishes', labelKey: 'wishes' as const },
  { id: 'letter', labelKey: 'letter' as const },
  { id: 'surprise', labelKey: 'surprise' as const },
];

export function Navigation({ visible, activeSection, onCelebrate }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b border-[#D4AF7C]/15 bg-[#0B0618]/80 backdrop-blur-md transition-all duration-700 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#welcome"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('welcome');
          }}
          className="shrink-0 whitespace-nowrap font-serif text-lg font-medium tracking-wide text-[#F8F6F1] transition-colors hover:text-[#D4AF7C]"
        >
          {SITE_CONTENT.meta.brandWordmark}
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'memory-1' && activeSection.startsWith('memory-'));
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                  isActive
                    ? 'text-[#D4AF7C]'
                    : 'text-[#F8F6F1]/75 hover:text-[#F8F6F1]'
                }`}
              >
                {SITE_CONTENT.navigation[item.labelKey]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D4AF7C] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (desktop) / menu toggle (mobile) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onCelebrate}
            className="hidden shrink-0 whitespace-nowrap rounded-full border border-[#D4AF7C]/55 px-4 py-2 text-xs font-medium tracking-[0.05em] text-[#D4AF7C] transition-all duration-200 hover:border-[#D4AF7C] hover:bg-[#D4AF7C] hover:text-[#0B0618] md:inline-flex"
          >
            {SITE_CONTENT.navigation.actionLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? SITE_CONTENT.navigation.closeMenuAria
                : SITE_CONTENT.navigation.openMenuAria
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF7C]/30 text-[#F8F6F1] transition-colors hover:border-[#D4AF7C]/70 hover:text-[#D4AF7C] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Subtle golden reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#8E6CB1] via-[#D4AF7C] to-[#F7B6C2] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-[#D4AF7C]/15 bg-[#0B0618]/96 px-6 py-5 backdrop-blur-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="flex min-h-[44px] items-center border-b border-[#D4AF7C]/10 text-sm font-medium text-[#F8F6F1]/85 transition-colors hover:text-[#D4AF7C]"
              >
                {SITE_CONTENT.navigation[item.labelKey]}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onCelebrate();
              }}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#D4AF7C]/65 bg-[#4B1D5E]/40 px-5 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] transition-colors hover:bg-[#D4AF7C] hover:text-[#0B0618]"
            >
              {SITE_CONTENT.navigation.actionLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
