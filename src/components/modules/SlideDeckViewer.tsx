import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Globe,
  Minimize2,
} from 'lucide-react';
import type { FontScaleKey } from '../../utils/viewerState';

export interface PresentationSlide {
  id: string;
  title: string;
  content: ReactNode;
}

export interface SlideTypographyScale {
  coverTitle: string;
  subtitle: string;
  slideHeading: string;
  body: string;
  cardTitle: string;
  cardBody: string;
  small: string;
  statValue: string;
  tableCell: string;
}

export const SLIDE_TYPE_SCALES: Record<FontScaleKey, SlideTypographyScale> = {
  sm: {
    coverTitle: 'text-2xl sm:text-3xl',
    subtitle: 'text-xs sm:text-sm',
    slideHeading: 'text-lg sm:text-xl',
    body: 'text-xs sm:text-[0.875rem] leading-relaxed',
    cardTitle: 'text-xs sm:text-sm',
    cardBody: 'text-xs sm:text-[0.8125rem] leading-relaxed',
    small: 'text-[11px] sm:text-xs',
    statValue: 'text-lg sm:text-xl',
    tableCell: 'text-xs',
  },
  md: {
    coverTitle: 'text-3xl sm:text-[2.5rem] lg:text-[2.85rem]',
    subtitle: 'text-sm sm:text-base',
    slideHeading: 'text-lg sm:text-[1.45rem]',
    body: 'text-sm sm:text-[0.98rem] leading-relaxed',
    cardTitle: 'text-sm sm:text-[0.98rem]',
    cardBody: 'text-xs sm:text-sm leading-relaxed',
    small: 'text-xs sm:text-[0.8125rem]',
    statValue: 'text-xl sm:text-2xl',
    tableCell: 'text-xs sm:text-sm',
  },
  lg: {
    coverTitle: 'text-3xl sm:text-[2.75rem] lg:text-[3.1rem]',
    subtitle: 'text-base sm:text-lg',
    slideHeading: 'text-xl sm:text-[1.65rem]',
    body: 'text-base sm:text-[1.08rem] leading-relaxed',
    cardTitle: 'text-base sm:text-lg',
    cardBody: 'text-sm sm:text-[0.95rem] leading-relaxed',
    small: 'text-xs sm:text-sm',
    statValue: 'text-2xl sm:text-[1.65rem]',
    tableCell: 'text-sm sm:text-[0.95rem]',
  },
  xl: {
    coverTitle: 'text-4xl sm:text-[3rem] lg:text-[3.35rem]',
    subtitle: 'text-lg sm:text-xl',
    slideHeading: 'text-2xl sm:text-[1.85rem]',
    body: 'text-lg sm:text-[1.1875rem] leading-relaxed',
    cardTitle: 'text-lg sm:text-xl',
    cardBody: 'text-base sm:text-[1.05rem] leading-relaxed',
    small: 'text-sm',
    statValue: 'text-2xl sm:text-3xl',
    tableCell: 'text-base',
  },
};

interface SlideDeckViewerProps {
  /** Unique deck identifier (e.g. subItem.id); changing this resets to Slide 1 */
  deckId: string;
  sessionNumber: string;
  subItemCode: string;
  subItemTitle: string;
  deckTopicTitle: string;
  slides: PresentationSlide[];
  selectedLanguage: string;
  onSelectLanguage?: (code: string) => void;
  /** Incrementing trigger from workspace "Slide Show" button */
  slideshowTrigger?: number;
}

/** Computes compact pagination items (e.g. [0, 1, 2, 'ellipsis', 14]) for Slide Show footer */
function getSlideShowPagination(
  current: number,
  total: number
): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i);
  }
  if (current <= 2) {
    return [0, 1, 2, 'ellipsis-right', total - 1];
  }
  if (current >= total - 3) {
    return [0, 'ellipsis-left', total - 3, total - 2, total - 1];
  }
  return [0, 'ellipsis-left', current - 1, current, current + 1, 'ellipsis-right', total - 1];
}

export function SlideDeckViewer({
  deckId,
  subItemTitle,
  slides,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger = 0,
}: SlideDeckViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const slideBodyRef = useRef<HTMLDivElement | null>(null);
  const selectorRef = useRef<HTMLDivElement | null>(null);
  const enteredNativeFullscreenRef = useRef(false);
  const prevTriggerRef = useRef(slideshowTrigger);

  // Reset to Slide 1 ONLY when switching to a different Study Notes module (NOT when changing language)
  useEffect(() => {
    setCurrentIndex(0);
    setSelectorOpen(false);
  }, [deckId]);

  const enterSlideshow = useCallback(() => {
    setSelectorOpen(false);
    setIsSlideshow(true);
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        const res = el.requestFullscreen();
        if (res && typeof res.then === 'function') {
          res
            .then(() => {
              enteredNativeFullscreenRef.current = true;
            })
            .catch(() => {
              enteredNativeFullscreenRef.current = false;
            });
        }
      }
    } catch {
      enteredNativeFullscreenRef.current = false;
    }
  }, []);

  const exitSlideshow = useCallback(() => {
    setIsSlideshow(false);
    enteredNativeFullscreenRef.current = false;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen exit errors
    }
  }, []);

  // Open full-screen Slide Show when workspace "Slide Show" button is clicked
  useEffect(() => {
    if (slideshowTrigger > prevTriggerRef.current) {
      prevTriggerRef.current = slideshowTrigger;
      enterSlideshow();
    } else {
      prevTriggerRef.current = slideshowTrigger;
    }
  }, [slideshowTrigger, enterSlideshow]);

  // Close compact slide dropdown when clicking outside
  useEffect(() => {
    if (!selectorOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(e.target as Node)) {
        setSelectorOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectorOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [selectorOpen]);

  // Sync if the user exits native browser fullscreen via Esc
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && enteredNativeFullscreenRef.current) {
        enteredNativeFullscreenRef.current = false;
        setIsSlideshow(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Clean up native fullscreen if component unmounts while active
  useEffect(() => {
    return () => {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, []);

  const totalSlides = slides.length;
  const safeIndex = Math.min(Math.max(currentIndex, 0), Math.max(totalSlides - 1, 0));
  const currentSlide = slides[safeIndex];
  const isFirstSlide = safeIndex === 0;
  const isLastSlide = safeIndex === totalSlides - 1;
  const isMarathi = selectedLanguage === 'mr';
  const paddedSlideNumber = String(safeIndex + 1).padStart(2, '0');

  const slideshowPageItems = useMemo(
    () => getSlideShowPagination(safeIndex, totalSlides),
    [safeIndex, totalSlides]
  );

  // Reset internal slide scroll position on slide or mode change
  useEffect(() => {
    if (slideBodyRef.current) {
      slideBodyRef.current.scrollTop = 0;
    }
  }, [safeIndex, deckId, isSlideshow]);

  // Keyboard navigation: Left/Right arrows, PageUp/PageDown, Space (in slideshow), Home/End, F, Esc
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Escape' && isSlideshow) {
        event.preventDefault();
        exitSlideshow();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        if (isSlideshow) {
          exitSlideshow();
        } else {
          enterSlideshow();
        }
      } else if (
        event.key === 'ArrowRight' ||
        event.key === 'PageDown' ||
        (isSlideshow && event.key === ' ')
      ) {
        event.preventDefault();
        setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1));
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      } else if (event.key === 'Home') {
        event.preventDefault();
        setCurrentIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setCurrentIndex(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides, isSlideshow, enterSlideshow, exitSlideshow]);

  if (!currentSlide) return null;

  return (
    <div
      data-testid="ppt-slide-deck"
      data-slide-index={safeIndex + 1}
      data-slide-total={totalSlides}
      data-slideshow={isSlideshow ? 'true' : 'false'}
      className={
        isSlideshow
          ? 'fixed inset-0 z-50 bg-[#EBF2FB] flex flex-col px-3 sm:px-5 lg:px-7 py-2.5 sm:py-3.5'
          : 'w-full flex flex-col gap-3.5 sm:gap-4'
      }
      lang={isMarathi ? 'mr' : 'en'}
    >
      {/* Full-Screen Slide Show Top Chrome (matching Mockup 1; NOT rendered in normal workspace view) */}
      {isSlideshow && (
        <header className="no-print shrink-0 flex items-center justify-between gap-3 pb-2.5 sm:pb-3 select-none">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <BookOpen
              className="w-5.5 h-5.5 text-[#0A2242] shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="font-display font-bold text-base sm:text-lg text-[#0A2242] whitespace-nowrap">
              TallyPrime
            </span>
            <span className="h-5 w-px bg-slate-300 shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base font-medium text-[#0A2242]/80 truncate">
              {subItemTitle}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <span
              data-testid="slideshow-counter"
              className="text-xs sm:text-sm font-medium text-[#0A2242] tabular-nums whitespace-nowrap"
            >
              Slide {safeIndex + 1} of {totalSlides}
            </span>

            {onSelectLanguage && (
              <button
                type="button"
                onClick={() => onSelectLanguage(isMarathi ? 'en' : 'mr')}
                aria-label={isMarathi ? 'Switch slide language to English' : 'Switch slide language to Marathi'}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-[#0A2242] hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isMarathi ? 'EN' : 'मराठी'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={exitSlideshow}
              data-testid="exit-slideshow-btn"
              title="Exit Slide Show (Esc)"
              className="inline-flex items-center gap-2 h-9 px-3.5 sm:px-4 rounded-lg bg-[#0A2242] hover:bg-[#13325C] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Minimize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Exit</span>
            </button>
          </div>
        </header>
      )}

      {/* ================= WARM IVORY 16:9 POWERPOINT SLIDE CANVAS ================= */}
      <section
        aria-roledescription="slide"
        aria-label={`Slide ${safeIndex + 1} of ${totalSlides}: ${currentSlide.title}`}
        className={`relative w-full bg-[#FFF8F0] rounded-2xl border border-[#EAE0D5] flex flex-col overflow-hidden ${
          isSlideshow
            ? 'flex-1 min-h-0 shadow-[0_14px_40px_rgba(10,34,66,0.12)]'
            : 'md:aspect-[16/9] min-h-[430px] shadow-[0_10px_30px_rgba(10,34,66,0.08)]'
        }`}
      >
        {/* Subtle Organic Corner Decorations (Soft Mint top-right + Warm Apricot bottom-left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-[#BCE3C9]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#F7BA89]/80"
        />

        {/* Slide Body — centered cleanly, smooth internal scroll only when zoomed/overflowing */}
        <div
          ref={slideBodyRef}
          data-testid="slide-body"
          className={`relative z-10 flex-1 min-h-0 overflow-y-auto viewer-scroll flex flex-col ${
            isSlideshow
              ? 'px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-4'
              : 'px-5 sm:px-9 lg:px-11 pt-5 sm:pt-7 pb-3'
          }`}
        >
          <div
            key={currentSlide.id}
            className={`my-auto w-full ${
              isSlideshow
                ? 'max-w-[1220px] mx-auto lg:[zoom:1.12] xl:[zoom:1.18]'
                : ''
            }`}
          >
            {currentSlide.content}
          </div>
        </div>

        {/* Clean Minimal Slide Footer Rule (Disha Computers left, zero-padded slide number right) */}
        <div
          className={`relative z-10 shrink-0 select-none ${
            isSlideshow ? 'px-6 sm:px-10 lg:px-14 pb-3.5 sm:pb-4' : 'px-5 sm:px-9 lg:px-11 pb-3 sm:pb-3.5'
          }`}
        >
          <div className="border-t border-[#D6CCC0] pt-2.5 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-medium text-[#0A2242]/80">
            <span>Disha Computers</span>
            <span
              data-testid="slide-number-badge"
              className="font-mono tabular-nums font-semibold text-[#0A2242]"
            >
              {paddedSlideNumber}
            </span>
          </div>
        </div>
      </section>

      {/* ================= SINGLE SLIDE NAVIGATION BAR ================= */}
      <div
        className={`no-print shrink-0 w-full flex items-center justify-between gap-2 sm:gap-3 select-none ${
          isSlideshow ? 'pt-3 sm:pt-3.5' : ''
        }`}
      >
        {/* Left: Previous Button */}
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
          disabled={isFirstSlide}
          data-testid="prev-slide-btn"
          className="inline-flex items-center justify-center gap-2 h-10 px-3.5 sm:px-4 rounded-lg bg-white border border-slate-200/90 text-xs sm:text-sm font-semibold text-[#0A2242] hover:bg-slate-50 hover:border-slate-300 disabled:bg-slate-100/70 disabled:text-slate-400 disabled:border-slate-200/70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Previous</span>
        </button>

        {/* Center: Compact Dropdown in Workspace Mode (Mockup 2) OR Numbered Circles in Slide Show (Mockup 1) */}
        {isSlideshow ? (
          <nav
            aria-label="Slide pagination"
            className="flex items-center justify-center gap-1.5 sm:gap-2"
          >
            {slideshowPageItems.map((item) => {
              if (typeof item !== 'number') {
                return (
                  <span
                    key={item}
                    className="px-1 text-slate-500 font-semibold select-none"
                    aria-hidden="true"
                  >
                    …
                  </span>
                );
              }
              const isActive = item === safeIndex;
              const slideTitle = slides[item]?.title ?? `Slide ${item + 1}`;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentIndex(item)}
                  aria-label={`Go to Slide ${item + 1}: ${slideTitle}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-9 h-9 rounded-full text-xs sm:text-sm font-semibold tabular-nums inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] cursor-pointer ${
                    isActive
                      ? 'bg-[#0057FF] text-white shadow-xs'
                      : 'bg-white border border-slate-300 text-[#0A2242] hover:border-[#0057FF] hover:text-[#0057FF]'
                  }`}
                >
                  {item + 1}
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="relative" ref={selectorRef}>
            <button
              type="button"
              onClick={() => setSelectorOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={selectorOpen}
              data-testid="slide-selector-btn"
              className="inline-flex items-center justify-center gap-2.5 h-10 px-4 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-[#0A2242] hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors tabular-nums whitespace-nowrap cursor-pointer"
            >
              <span data-testid="slide-counter">
                Slide {safeIndex + 1} of {totalSlides}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                  selectorOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {selectorOpen && (
              <div
                role="listbox"
                aria-label="Jump to slide"
                className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 sm:w-80 max-h-72 overflow-y-auto viewer-scroll rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-40"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setSelectorOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center gap-2.5 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EFF5FF] text-[#0057FF] font-semibold'
                          : 'text-[#0A2242] hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-mono tabular-nums text-xs opacity-70 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{slide.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Right: Next Slide Button (Strictly separate from Mark complete!) */}
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1))}
          disabled={isLastSlide}
          data-testid="next-slide-btn"
          className="inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 rounded-lg bg-[#0057FF] hover:bg-[#0046D6] text-white text-xs sm:text-sm font-semibold shadow-xs disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#0057FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Next slide</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
