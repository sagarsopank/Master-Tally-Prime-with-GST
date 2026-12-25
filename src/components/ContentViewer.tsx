import { useEffect, useState, type RefObject } from 'react';
import { Maximize2, Printer } from 'lucide-react';
import type { Topic, TopicSubItem } from '../data/topicsData';
import type { FontScaleKey } from '../utils/viewerState';
import { AccountNotesView } from './modules/AccountNotesView';
import { AccountQuizStudio } from './modules/AccountQuizStudio';
import { JournalEntryStudio } from './modules/JournalEntryStudio';
import { SessionFiveAssignmentView } from './modules/SessionFiveAssignmentView';
import { SessionFiveNotesDeck } from './modules/SessionFiveNotesDeck';
import { SessionFiveQuizStudio } from './modules/SessionFiveQuizStudio';
import { SessionOneNotesDeck } from './modules/SessionOneNotesDeck';
import { SessionOneQuizStudio } from './modules/SessionOneQuizStudio';
import { SessionSixAssignmentView } from './modules/SessionSixAssignmentView';
import { SessionSixNotesDeck } from './modules/SessionSixNotesDeck';
import { SessionSevenExamplesView } from './modules/SessionSevenExamplesView';
import { SessionSevenNotesDeck } from './modules/SessionSevenNotesDeck';
import { SessionSevenQuizStudio } from './modules/SessionSevenQuizStudio';
import { TypesNotesView } from './modules/TypesNotesView';
import { TypesQuizStudio } from './modules/TypesQuizStudio';

interface ContentViewerProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
  topic: Topic;
  subItem: TopicSubItem;
  fontScale: FontScaleKey;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onPrint: () => void;
}

export function ContentViewer({
  scrollContainerRef,
  topic,
  subItem,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  onPrint,
}: ContentViewerProps) {
  const [slideshowTrigger, setSlideshowTrigger] = useState(0);

  // Scroll the internal pane back to top when switching activities
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [subItem.id, scrollContainerRef]);

  const isSlideDeck =
    subItem.type === 'notes' ||
    subItem.type === 'account-notes' ||
    subItem.type === 'types-notes' ||
    subItem.type === 'groups-notes' ||
    subItem.type === 'ledger-notes' ||
    subItem.type === 'voucher-notes';

  return (
    <main
      ref={scrollContainerRef}
      data-testid="notes-scroll-pane"
      tabIndex={0}
      aria-label={`${topic.title} — ${subItem.title}`}
      className="print-full flex-1 min-h-0 overflow-y-auto viewer-scroll bg-[#F4F7FC] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 focus:outline-none"
    >
      <div
        data-testid="reading-sheet"
        data-font-scale={fontScale}
        className={
          isSlideDeck
            ? 'print-full w-full max-w-[1060px] mx-auto min-h-full flex flex-col justify-center'
            : 'print-full w-full max-w-[1160px] mx-auto flex flex-col'
        }
      >
        {/* Above-Lesson Title & Action Row (Print + Slide Show) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3.5 sm:mb-4">
          <h1 className="font-display font-bold text-xl sm:text-[1.6rem] tracking-tight text-[#0A2242] leading-tight">
            {subItem.title}
          </h1>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onPrint}
              aria-label="Print current lesson"
              className="inline-flex items-center gap-2 h-9.5 px-3.5 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-[#0A2242] hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#0A2242]/80 shrink-0" aria-hidden="true" />
              <span>Print</span>
            </button>

            {isSlideDeck && (
              <button
                type="button"
                onClick={() => setSlideshowTrigger((c) => c + 1)}
                data-testid="open-slideshow-btn"
                title="Start Full-Screen Slide Show (F)"
                className="inline-flex items-center gap-2 h-9.5 px-4 rounded-lg bg-[#0A2242] hover:bg-[#13325C] text-white text-xs sm:text-sm font-semibold shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Slide Show</span>
              </button>
            )}
          </div>
        </div>

        {/* Lesson Content Body */}
        <article
          className={
            isSlideDeck
              ? 'print-full w-full'
              : 'print-full w-full bg-white border border-slate-200/90 rounded-xl shadow-[0_2px_10px_rgba(10,34,66,0.05)] px-4 sm:px-7 lg:px-8 py-4 sm:py-6'
          }
        >
          {/* ===================== SESSION 01 STUDY NOTES (PPT SLIDE DECK) ===================== */}
          {subItem.type === 'notes' && (
            <SessionOneNotesDeck
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              topicTitle={topic.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {/* ===================== SESSION 01: 50-MCQ ACCOUNTING QUIZ ===================== */}
          {subItem.type === 'session1-quiz' && (
            <SessionOneQuizStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 02: WHAT IS AN ACCOUNT? ===================== */}
          {subItem.type === 'account-notes' && (
            <AccountNotesView
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {subItem.type === 'account-quiz' && (
            <AccountQuizStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 03: TYPES OF ACCOUNTS ===================== */}
          {subItem.type === 'types-notes' && (
            <TypesNotesView
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {subItem.type === 'types-quiz' && (
            <TypesQuizStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 04: JOURNAL ENTRY PRACTICE ===================== */}
          {subItem.type === 'journal-studio' && (
            <JournalEntryStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 05: TALLY PRIME ACCOUNTING GROUPS ===================== */}
          {subItem.type === 'groups-notes' && (
            <SessionFiveNotesDeck
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              topicTitle={topic.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {subItem.type === 'groups-quiz' && (
            <SessionFiveQuizStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {subItem.type === 'groups-assignment' && (
            <SessionFiveAssignmentView
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 06: LEDGER CREATION IN TALLY PRIME ===================== */}
          {subItem.type === 'ledger-notes' && (
            <SessionSixNotesDeck
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              topicTitle={topic.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {subItem.type === 'ledger-assignment' && (
            <SessionSixAssignmentView
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {/* ===================== SESSION 07: TALLY PRIME VOUCHER TYPES ===================== */}
          {subItem.type === 'voucher-notes' && (
            <SessionSevenNotesDeck
              deckId={subItem.id}
              sessionNumber={topic.sessionNumber}
              subItemCode={subItem.code}
              subItemTitle={subItem.title}
              topicTitle={topic.title}
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={onSelectLanguage}
              slideshowTrigger={slideshowTrigger}
            />
          )}

          {subItem.type === 'voucher-quiz' && (
            <SessionSevenQuizStudio
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}

          {subItem.type === 'voucher-examples' && (
            <SessionSevenExamplesView
              fontScale={fontScale}
              selectedLanguage={selectedLanguage}
            />
          )}
        </article>
      </div>
    </main>
  );
}
