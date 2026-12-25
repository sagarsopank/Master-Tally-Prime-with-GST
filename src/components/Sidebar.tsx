import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ClipboardCheck,
  FileText,
  Home,
  X,
} from 'lucide-react';
import { COURSE_METADATA, type Topic } from '../data/topicsData';

interface SidebarProps {
  topics: Topic[];
  expandedTopicIds: ReadonlySet<string>;
  activeSubItemId: string;
  completedSubItemIds: ReadonlySet<string>;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  isOpenMobile: boolean;
  isVisibleDesktop: boolean;
  onCloseMobile: () => void;
  onHideDesktop: () => void;
  onToggleTopicExpand: (topicId: string) => void;
  onSelectSubItem: (topicId: string, subItemId: string) => void;
  onGoHome: () => void;
}

/** Splits titles like "Accounting Quiz (50 MCQs)" into clean label + concise count tag */
function parseSubItemLabel(rawTitle: string): { label: string; countTag: string | null } {
  const match = rawTitle.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!match) {
    return { label: rawTitle, countTag: null };
  }
  return {
    label: match[1].trim(),
    countTag: match[2].trim(),
  };
}

export function Sidebar({
  topics,
  expandedTopicIds,
  activeSubItemId,
  completedSubItemIds,
  completedCount,
  totalCount,
  progressPercent,
  isOpenMobile,
  isVisibleDesktop,
  onCloseMobile,
  onHideDesktop,
  onToggleTopicExpand,
  onSelectSubItem,
  onGoHome,
}: SidebarProps) {
  return (
    <>
      {/* Backdrop scrim for mobile & tablet drawer */}
      {isOpenMobile && (
        <div
          className="no-print fixed inset-0 bg-[#041021]/60 backdrop-blur-[1px] z-40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        id="course-sidebar"
        aria-label="Course syllabus navigation"
        className={`no-print fixed lg:static inset-y-0 left-0 z-50 lg:z-20 w-[280px] sm:w-[296px] lg:w-[272px] xl:w-[288px] shrink-0 bg-[#0A2242] text-white border-r border-white/10 flex flex-col min-h-0 transition-transform duration-200 ease-out select-none ${
          isOpenMobile ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full'
        } ${isVisibleDesktop ? 'lg:flex lg:translate-x-0' : 'lg:hidden'}`}
      >
        {/* Top Brand & Collapse Row */}
        <div className="h-14 px-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Return to Disha Computers landing page"
            className="inline-flex items-center gap-2.5 min-w-0 text-left rounded-md py-1 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-colors cursor-pointer"
          >
            <BookOpen
              className="w-5.5 h-5.5 text-white shrink-0"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span className="font-display font-bold text-[1.02rem] tracking-tight text-white truncate">
              {COURSE_METADATA.instituteName}
            </span>
          </button>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={onHideDesktop}
            aria-label="Collapse course sidebar"
            title="Collapse sidebar"
            className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/[0.08] border border-white/10 text-sky-100 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronsLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Mobile close drawer button */}
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close course sidebar"
            title="Close sidebar"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/[0.08] border border-white/10 text-sky-100 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Course Title & Progress Block */}
        <div className="px-4 pt-4 pb-3.5 shrink-0">
          <h2 className="font-display font-bold text-[1.08rem] leading-snug text-white">
            {COURSE_METADATA.courseTitle}
          </h2>
          <p className="text-xs font-medium text-sky-200/80 mt-1.5">
            Course contents
          </p>
          <p
            data-testid="sidebar-progress-text"
            className="text-xs font-medium text-slate-300 tabular-nums mt-1"
          >
            {completedCount} of {totalCount} completed
          </p>

          {/* Slim Course Progress Bar */}
          <div
            className="mt-2.5 h-1.5 w-full rounded-full bg-white/15 overflow-hidden"
            role="progressbar"
            aria-label="Course completion progress"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#3B82F6] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Independently Scrollable Session Accordion */}
        <nav
          aria-label="Course sessions"
          className="flex-1 min-h-0 overflow-y-auto sidebar-scroll px-3 py-1 space-y-1"
        >
          {topics.map((topic, topicIdx) => {
            const isExpanded = expandedTopicIds.has(topic.id);
            const containsActive = topic.subItems.some(
              (sub) => sub.id === activeSubItemId
            );

            return (
              <div
                key={topic.id}
                className={
                  isExpanded
                    ? 'rounded-xl bg-white/[0.06] border border-white/[0.08] p-2 my-1.5'
                    : `px-1 py-1 ${
                        topicIdx < topics.length - 1 ? 'border-b border-white/10' : ''
                      }`
                }
              >
                {/* Session Header Toggle */}
                <button
                  type="button"
                  onClick={() => onToggleTopicExpand(topic.id)}
                  aria-expanded={isExpanded}
                  className={`w-full text-left px-2 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer ${
                    isExpanded
                      ? 'hover:bg-white/[0.05]'
                      : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[11px] font-bold tracking-[0.07em] uppercase leading-tight ${
                        containsActive || isExpanded
                          ? 'text-[#60A5FA]'
                          : 'text-[#7DD3FC]/80'
                      }`}
                    >
                      {topic.sessionNumber}
                    </span>
                    <span className="block font-display font-bold text-[0.9rem] text-white leading-snug mt-0.5 break-words">
                      {topic.title}
                    </span>
                  </span>

                  <span
                    className="text-sky-200/80 shrink-0"
                    aria-hidden="true"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {/* Sub-Items List */}
                {isExpanded && (
                  <ul role="list" className="mt-1.5 space-y-1">
                    {topic.subItems.map((subItem) => {
                      const isActive = subItem.id === activeSubItemId;
                      const isCompleted = completedSubItemIds.has(subItem.id);
                      const isNotesType =
                        subItem.type === 'notes' ||
                        subItem.type === 'account-notes' ||
                        subItem.type === 'types-notes' ||
                        subItem.type === 'groups-notes' ||
                        subItem.type === 'ledger-notes' ||
                        subItem.type === 'voucher-notes';
                      const ItemIcon = isNotesType ? FileText : ClipboardCheck;
                      const { label, countTag } = parseSubItemLabel(subItem.title);

                      return (
                        <li key={subItem.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSubItem(topic.id, subItem.id);
                              onCloseMobile();
                            }}
                            aria-current={isActive ? 'page' : undefined}
                            className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-[0.83rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer ${
                              isActive
                                ? 'bg-[#0057FF] text-white font-semibold shadow-xs'
                                : 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0 flex-1">
                              <ItemIcon
                                className={`w-4 h-4 shrink-0 ${
                                  isActive ? 'text-white' : 'text-sky-200/75'
                                }`}
                                aria-hidden="true"
                              />
                              <span
                                className={`font-mono tabular-nums text-[11.5px] shrink-0 ${
                                  isActive ? 'text-white/95' : 'text-sky-200/70'
                                }`}
                              >
                                {subItem.code}
                              </span>
                              <span className="leading-snug truncate">{label}</span>
                            </span>

                            <span className="flex items-center gap-1.5 shrink-0">
                              {countTag && (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10.5px] font-medium tabular-nums whitespace-nowrap ${
                                    isActive
                                      ? 'bg-white/20 text-white'
                                      : 'bg-white/[0.12] text-sky-100/90'
                                  }`}
                                >
                                  {countTag}
                                </span>
                              )}

                              {isCompleted && (
                                <span
                                  className={`inline-flex items-center shrink-0 ${
                                    isActive ? 'text-emerald-200' : 'text-emerald-400'
                                  }`}
                                  title="Completed"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span className="sr-only">Completed</span>
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Pinned Bottom Home Button */}
        <div className="px-3 py-3 border-t border-white/10 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="w-full px-3 py-2 rounded-lg flex items-center gap-2.5 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-colors cursor-pointer"
          >
            <Home className="w-4.5 h-4.5 text-sky-200 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </button>
        </div>
      </aside>
    </>
  );
}
