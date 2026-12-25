import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderTree,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  SESSION_05_QUIZ_MCQS,
  SESSION_05_QUIZ_MR,
  type GroupsMcqOptionKey,
  type SessionFiveMcq,
  type SessionFiveQuizSet,
} from '../../data/sessionFiveQuizData';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface SessionFiveQuizStudioProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

interface SingleMcqAttempt {
  selectedKey: GroupsMcqOptionKey | null;
  submitted: boolean;
}

const SET_1_MCQS = SESSION_05_QUIZ_MCQS.filter((q) => q.set === 'set1');
const SET_2_MCQS = SESSION_05_QUIZ_MCQS.filter((q) => q.set === 'set2');

export function SessionFiveQuizStudio({
  fontScale,
  selectedLanguage,
}: SessionFiveQuizStudioProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';

  const [activeSet, setActiveSet] = useState<SessionFiveQuizSet>('set1');
  const [setIndices, setSetIndices] = useState<Record<SessionFiveQuizSet, number>>({
    set1: 0,
    set2: 0,
  });
  const [attempts, setAttempts] = useState<Record<string, SingleMcqAttempt>>({});

  const questions: SessionFiveMcq[] = activeSet === 'set1' ? SET_1_MCQS : SET_2_MCQS;
  const currentIdx = setIndices[activeSet];
  const currentQuestion = questions[currentIdx] ?? questions[0];
  const localizedCopy = isMarathi ? SESSION_05_QUIZ_MR[currentQuestion.id] : undefined;

  const currentAttempt = attempts[currentQuestion.id] ?? {
    selectedKey: null,
    submitted: false,
  };

  const isCurrentCorrect =
    currentAttempt.submitted && currentAttempt.selectedKey === currentQuestion.correctKey;

  const setStats = useMemo(() => {
    const compute = (list: SessionFiveMcq[]) => {
      let answered = 0;
      let correct = 0;
      for (const q of list) {
        const a = attempts[q.id];
        if (a?.submitted) {
          answered += 1;
          if (a.selectedKey === q.correctKey) {
            correct += 1;
          }
        }
      }
      return { answered, correct, total: list.length };
    };
    return {
      set1: compute(SET_1_MCQS),
      set2: compute(SET_2_MCQS),
    };
  }, [attempts]);

  const totalAnswered = setStats.set1.answered + setStats.set2.answered;
  const totalCorrect = setStats.set1.correct + setStats.set2.correct;

  const setQuestionIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(questions.length - 1, idx));
    setSetIndices((prev) => ({ ...prev, [activeSet]: clamped }));
  };

  const handleSelectOption = (key: GroupsMcqOptionKey) => {
    if (currentAttempt.submitted) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: { selectedKey: key, submitted: false },
    }));
  };

  const handleSubmitAnswer = () => {
    if (!currentAttempt.selectedKey || currentAttempt.submitted) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selectedKey: currentAttempt.selectedKey,
        submitted: true,
      },
    }));
  };

  const handleResetQuestion = () => {
    setAttempts((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const handlePrevQuestion = () => {
    if (currentIdx > 0) {
      setQuestionIndex(currentIdx - 1);
    } else if (activeSet === 'set2') {
      setActiveSet('set1');
      setSetIndices((prev) => ({ ...prev, set1: SET_1_MCQS.length - 1 }));
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setQuestionIndex(currentIdx + 1);
    } else if (activeSet === 'set1') {
      setActiveSet('set2');
      setSetIndices((prev) => ({ ...prev, set2: 0 }));
    }
  };

  const isFirstOverall = activeSet === 'set1' && currentIdx === 0;
  const isLastOverall = activeSet === 'set2' && currentIdx === SET_2_MCQS.length - 1;
  const canSubmit = !currentAttempt.submitted && currentAttempt.selectedKey !== null;

  return (
    <div data-testid="session5-quiz-studio">
      {/* Compact Single-Row Title & Inline Scorecard */}
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-xl sm:text-2xl">
          Tally Prime Accounting Groups Quiz
        </h2>

        <div className="inline-flex items-center gap-3 text-xs sm:text-[0.8125rem] bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-1.5 shrink-0">
          <span className="text-slate-500">
            Score:{' '}
            <strong className="font-mono tabular-nums font-semibold text-slate-900">
              {totalCorrect}/{totalAnswered}
            </strong>
          </span>
          <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
          <span className="text-slate-500">
            Attempted:{' '}
            <strong className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              {totalAnswered}/{SESSION_05_QUIZ_MCQS.length}
            </strong>
          </span>
        </div>
      </header>

      {/* Slim Set 1 / Set 2 Segmented Tabs + Inline Status Legend on One Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Tally Groups Quiz Sets"
          className="flex w-full sm:w-auto sm:inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSet === 'set1'}
            onClick={() => setActiveSet('set1')}
            className={`flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
              activeSet === 'set1'
                ? 'bg-[#0B63CE] text-white'
                : 'text-slate-700 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Set 1: Primary Groups </span>
            <span className="sm:hidden">Set 1 (1–25) </span>
            <span className="font-mono tabular-nums opacity-90">
              ({setStats.set1.correct}/{setStats.set1.total})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSet === 'set2'}
            onClick={() => setActiveSet('set2')}
            className={`flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
              activeSet === 'set2'
                ? 'bg-[#0B63CE] text-white'
                : 'text-slate-700 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Set 2: 13 Sub-Groups </span>
            <span className="sm:hidden">Set 2 (26–50) </span>
            <span className="font-mono tabular-nums opacity-90">
              ({setStats.set2.correct}/{setStats.set2.total})
            </span>
          </button>
        </div>

        {/* Inline Status Legend */}
        <div
          aria-label="Question status legend"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-slate-500"
        >
          <span className="inline-flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-[#0B63CE] border border-[#0B63CE] shrink-0"
              aria-hidden="true"
            />
            <span>Current</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-emerald-100 border border-emerald-400 shrink-0"
              aria-hidden="true"
            />
            <span>Correct</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-rose-100 border border-rose-400 shrink-0"
              aria-hidden="true"
            />
            <span>Incorrect</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-white border border-slate-300 shrink-0"
              aria-hidden="true"
            />
            <span>Unattempted</span>
          </span>
        </div>
      </div>

      {/* Single-Row Question Jump Strip (all 25 on one row on desktop) */}
      <div
        aria-label={`${activeSet === 'set1' ? 'Set 1' : 'Set 2'} question navigator`}
        className="mb-3.5 grid grid-cols-10 md:grid-cols-[repeat(25,minmax(0,1fr))] gap-1"
      >
        {questions.map((q, idx) => {
          const att = attempts[q.id];
          const isCurrent = idx === currentIdx;
          const isSolvedCorrect = att?.submitted && att.selectedKey === q.correctKey;
          const isSolvedWrong = att?.submitted && att.selectedKey !== q.correctKey;

          let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            btnStyle = 'bg-[#0B63CE] border-[#0B63CE] text-white font-semibold';
          } else if (isSolvedCorrect) {
            btnStyle = 'bg-emerald-50 border-emerald-300 text-[#059669] font-semibold';
          } else if (isSolvedWrong) {
            btnStyle = 'bg-rose-50 border-rose-300 text-rose-700 font-semibold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setQuestionIndex(idx)}
              aria-label={`Question ${q.num}${isCurrent ? ' (current)' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-7 w-full rounded border font-mono tabular-nums text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${btnStyle}`}
            >
              {q.num}
            </button>
          );
        })}
      </div>

      {/* Active Question Card — Soft Warm Cream Focus Container */}
      <section
        aria-label={`Question ${currentQuestion.num} of ${SESSION_05_QUIZ_MCQS.length}`}
        className="rounded-md border border-amber-200/80 bg-[#FFFDF2] shadow-sm overflow-hidden"
      >
        {/* Question Meta Header */}
        <div className="px-4 sm:px-5 py-2.5 bg-amber-50/75 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 font-medium text-slate-700">
            <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              {activeSet === 'set1' ? 'Set 1' : 'Set 2'} · Q{currentQuestion.num} of{' '}
              {SESSION_05_QUIZ_MCQS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-900">
              {currentQuestion.categoryTag}
            </span>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-600">
            Choose the correct Tally Group
          </span>
        </div>

        {/* Question Prompt & Options */}
        <div className="p-4 sm:p-5">
          {/* Highlighted Target Ledger Strip */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-white border border-amber-200/90 px-3 py-1.5 text-xs sm:text-sm">
            <FolderTree className="w-4 h-4 text-[#0B63CE] shrink-0" aria-hidden="true" />
            <span className="text-slate-500 font-medium">Ledger Name:</span>
            <strong className="font-display font-bold text-[#0F2942]">
              {currentQuestion.ledgerName}
            </strong>
          </div>

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className={`font-semibold text-slate-900 ${scaleSpec.bodyClass}`}
          >
            {localizedCopy?.question ?? currentQuestion.question}
          </p>

          <div
            role="radiogroup"
            aria-label={`Question ${currentQuestion.num} Tally Prime group choices`}
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          >
            {currentQuestion.options.map((opt) => {
              const isSelected = currentAttempt.selectedKey === opt.key;
              const isCorrectOption = currentQuestion.correctKey === opt.key;

              let cardStyle = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
              let statusBadge: { text: string; color: string; icon: 'ok' | 'bad' } | null =
                null;

              if (currentAttempt.submitted) {
                if (isCorrectOption) {
                  cardStyle =
                    'border-emerald-300 bg-emerald-50 text-emerald-950 font-medium';
                  statusBadge = { text: 'Correct', color: 'text-[#059669]', icon: 'ok' };
                } else if (isSelected && !isCorrectOption) {
                  cardStyle = 'border-rose-300 bg-rose-50 text-rose-950 font-medium';
                  statusBadge = { text: 'Incorrect', color: 'text-rose-700', icon: 'bad' };
                } else {
                  cardStyle = 'border-slate-200 bg-slate-50/70 text-slate-500';
                }
              } else if (isSelected) {
                cardStyle =
                  'border-[#0B63CE] bg-[#E8F1FD] text-[#0B4EA2] font-semibold';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={currentAttempt.submitted}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left px-3.5 py-3 rounded-md border flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] disabled:cursor-default ${cardStyle}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono tabular-nums text-xs font-semibold w-6 h-6 rounded border border-current/25 inline-flex items-center justify-center shrink-0">
                      {opt.key}
                    </span>
                    <span className="text-sm sm:text-[0.95rem] font-medium leading-snug">
                      {opt.label}
                    </span>
                  </span>

                  {statusBadge ? (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${statusBadge.color}`}
                    >
                      {statusBadge.icon === 'ok' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{statusBadge.text}</span>
                    </span>
                  ) : !currentAttempt.submitted ? (
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#0B63CE] border-[#0B63CE] text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Submit / Reset / Navigation Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {!currentAttempt.submitted ? (
                <button
                  key="check-answer"
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmitAnswer}
                  className={`px-5 py-2 rounded-md text-sm font-semibold border transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#0B63CE] ${
                    canSubmit
                      ? 'bg-[#0B63CE] border-[#0B63CE] text-white hover:bg-[#094FA6] shadow-xs cursor-pointer'
                      : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Check Answer
                </button>
              ) : (
                <button
                  key="try-again"
                  type="button"
                  onClick={handleResetQuestion}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isFirstOverall}
                onClick={handlePrevQuestion}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev Q</span>
              </button>
              <button
                type="button"
                disabled={isLastOverall}
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <span>Next Q</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Explanation Panel after Submission */}
          {currentAttempt.submitted && (
            <div
              role="status"
              lang={isMarathi ? 'mr' : 'en'}
              className={`mt-5 rounded-md border px-5 py-4 ${
                isCurrentCorrect
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/60 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {isCurrentCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <p
                  className={`font-display font-semibold text-sm sm:text-base ${
                    isCurrentCorrect ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {isCurrentCorrect
                    ? isMarathi
                      ? 'बरोबर! तुम्ही अगदी अचूक Tally Prime Group निवडला आहे.'
                      : 'Correct! Exact Tally Prime Accounting Group.'
                    : isMarathi
                      ? `चूक झाली — बरोबर Group option ${currentQuestion.correctKey} आहे (वर highlight केला आहे).`
                      : `Not quite — Option ${currentQuestion.correctKey} is the correct Tally Prime Group.`}
                </p>
              </div>
              <p className={`mt-2 text-slate-800 ${scaleSpec.bodyClass}`}>
                {localizedCopy?.explanation ?? currentQuestion.explanation}
              </p>
              <p className="mt-2.5 pt-2.5 border-t border-slate-200/80 text-sm font-medium text-slate-700">
                <strong className="text-slate-900">Key Takeaway:</strong>{' '}
                {localizedCopy?.keyTakeaway ?? currentQuestion.keyTakeaway}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
