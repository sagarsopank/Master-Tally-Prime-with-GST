import { CheckCircle2, Circle } from 'lucide-react';

interface FooterProps {
  currentIndex: number;
  totalItems: number;
  isCurrentCompleted: boolean;
  onToggleComplete: () => void;
}

export function Footer({
  currentIndex,
  totalItems,
  isCurrentCompleted,
  onToggleComplete,
}: FooterProps) {
  return (
    <footer className="no-print h-14 shrink-0 bg-white border-t border-slate-200/90 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 z-20 select-none">
      {/* Left: Lesson Position Counter */}
      <div
        data-testid="lesson-position"
        className="text-sm font-medium text-[#0A2242] tabular-nums"
      >
        {totalItems > 0 ? `Lesson ${currentIndex + 1} of ${totalItems}` : 'Lesson 0 of 0'}
      </div>

      {/* Right: Standalone Mark Complete Action (strictly separate from slide navigation) */}
      <button
        type="button"
        onClick={onToggleComplete}
        aria-pressed={isCurrentCompleted}
        data-testid="mark-complete-btn"
        className={`inline-flex items-center gap-2 h-9.5 px-4 rounded-lg border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] whitespace-nowrap shrink-0 cursor-pointer ${
          isCurrentCompleted
            ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100/80'
            : 'bg-white border-[#0A2242]/35 text-[#0A2242] hover:bg-slate-50 hover:border-[#0A2242]/60'
        }`}
      >
        {isCurrentCompleted ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
        ) : (
          <Circle className="w-4 h-4 text-[#0A2242]/75 shrink-0" aria-hidden="true" />
        )}
        <span>{isCurrentCompleted ? 'Completed' : 'Mark complete'}</span>
      </button>
    </footer>
  );
}
