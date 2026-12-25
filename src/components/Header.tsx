import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { COURSE_METADATA } from '../data/topicsData';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../utils/viewerState';

interface HeaderProps {
  sessionNumber: string;
  activityTitle: string;
  fontScale: FontScaleKey;
  onDecreaseFont: () => void;
  onResetFont: () => void;
  onIncreaseFont: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  isSidebarOpenMobile: boolean;
  onToggleSidebarMobile: () => void;
  isSidebarVisibleDesktop: boolean;
  onToggleSidebarDesktop: () => void;
}

export function Header({
  sessionNumber,
  activityTitle,
  fontScale,
  onDecreaseFont,
  onResetFont,
  onIncreaseFont,
  selectedLanguage,
  onSelectLanguage,
  isSidebarOpenMobile,
  onToggleSidebarMobile,
  isSidebarVisibleDesktop,
  onToggleSidebarDesktop,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const activeLanguage =
    COURSE_METADATA.availableLanguages.find((l) => l.code === selectedLanguage) ??
    COURSE_METADATA.availableLanguages[0];

  const canDecrease = fontScale !== 'sm';
  const canIncrease = fontScale !== 'xl';

  return (
    <header className="no-print h-14 shrink-0 bg-white text-[#0A2242] border-b border-slate-200/90 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 z-30 select-none">
      {/* Left Zone: Sidebar Toggle + Clean Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        {/* Mobile/Tablet drawer toggle */}
        <button
          type="button"
          onClick={onToggleSidebarMobile}
          aria-label={isSidebarOpenMobile ? 'Close course contents' : 'Open course contents'}
          aria-expanded={isSidebarOpenMobile}
          aria-controls="course-sidebar"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-[#0A2242] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors shrink-0 cursor-pointer"
        >
          {isSidebarOpenMobile ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
        </button>

        {/* Desktop reopen sidebar button (shown only when desktop sidebar is collapsed) */}
        {!isSidebarVisibleDesktop && (
          <button
            type="button"
            onClick={onToggleSidebarDesktop}
            aria-label="Show course sidebar"
            title="Show sidebar"
            className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#0A2242] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4 text-[#0057FF] shrink-0" aria-hidden="true" />
            <span>Course</span>
          </button>
        )}

        {/* Breadcrumb */}
        <nav
          aria-label="Current lesson breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm min-w-0 truncate"
        >
          <span className="font-semibold text-[#0A2242] whitespace-nowrap shrink-0">
            {sessionNumber}
          </span>
          <span className="text-slate-300 shrink-0" aria-hidden="true">
            /
          </span>
          <span className="text-slate-600 font-medium truncate">
            {activityTitle}
          </span>
        </nav>
      </div>

      {/* Right Zone: Font Size Controls (A- / A / A+) & Language Selector */}
      <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
        {/* Light Segmented Font Size Control */}
        <div
          role="group"
          aria-label="Reading text size"
          className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
        >
          <button
            type="button"
            onClick={onDecreaseFont}
            disabled={!canDecrease}
            aria-label="Decrease font size"
            title="Decrease font size"
            className={`px-2 sm:px-2.5 h-7.5 text-xs font-semibold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer ${
              fontScale === 'sm'
                ? 'bg-[#0A2242] text-white'
                : 'text-[#0A2242] hover:bg-slate-200/70'
            }`}
          >
            A-
          </button>
          <button
            type="button"
            onClick={onResetFont}
            aria-label={`Reset font size to default (currently ${FONT_SCALE_SPECS[fontScale].percentLabel})`}
            title={`Current size: ${FONT_SCALE_SPECS[fontScale].percentLabel} — Click to reset`}
            className={`px-2.5 sm:px-3 h-7.5 text-xs font-semibold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] whitespace-nowrap shrink-0 cursor-pointer ${
              fontScale === 'md'
                ? 'bg-[#0A2242] text-white'
                : 'text-[#0A2242] hover:bg-slate-200/70'
            }`}
          >
            A
          </button>
          <button
            type="button"
            onClick={onIncreaseFont}
            disabled={!canIncrease}
            aria-label="Increase font size"
            title="Increase font size"
            className={`px-2 sm:px-2.5 h-7.5 text-xs font-semibold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer ${
              fontScale === 'lg' || fontScale === 'xl'
                ? 'bg-[#0A2242] text-white'
                : 'text-[#0A2242] hover:bg-slate-200/70'
            }`}
          >
            A+
          </button>
        </div>

        <span
          className="hidden sm:inline-block h-5 w-px bg-slate-200 shrink-0"
          aria-hidden="true"
        />

        {/* Language Dropdown */}
        <div className="relative" ref={menuContainerRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label="Select course language"
            data-testid="language-selector-btn"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#0A2242] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#0A2242]/80 shrink-0" aria-hidden="true" />
            <span>
              {activeLanguage.code === 'mr' ? activeLanguage.nativeLabel : activeLanguage.label}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Course language options"
              className="absolute right-0 mt-2 w-52 rounded-xl bg-white text-[#0A2242] border border-slate-200 shadow-lg py-1.5 z-50"
            >
              <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                Course Language
              </div>
              <div className="py-1">
                {COURSE_METADATA.availableLanguages.map((lang) => {
                  const isSelected = lang.code === selectedLanguage;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      disabled={!lang.available}
                      onClick={() => {
                        if (lang.available) {
                          onSelectLanguage(lang.code);
                          setMenuOpen(false);
                        }
                      }}
                      className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#EFF5FF] text-[#0057FF] font-semibold'
                          : 'hover:bg-slate-50 text-[#0A2242]'
                      }`}
                    >
                      <span className="truncate">
                        {lang.label}
                        {lang.nativeLabel !== lang.label ? ` (${lang.nativeLabel})` : ''}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#0057FF] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
