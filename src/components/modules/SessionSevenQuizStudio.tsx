import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ReceiptText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  SESSION_07_QUIZ_MCQS,
  SESSION_07_QUIZ_MR,
  type SessionSevenMcq,
  type VoucherMcqOptionKey,
  type VoucherQuizLevel,
} from '../../data/sessionSevenQuizData';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface SessionSevenQuizStudioProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

interface SingleMcqAttempt {
  selectedKey: VoucherMcqOptionKey | null;
  submitted: boolean;
}

const BASIC_MCQS = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'basic');
const INTERMEDIATE_MCQS = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'intermediate');
const ADVANCED_MCQS = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'advanced');

const LEVEL_ORDER: VoucherQuizLevel[] = ['basic', 'intermediate', 'advanced'];

const LEVEL_META: Record<
  VoucherQuizLevel,
  {
    label: string;
    shortLabel: string;
    range: string;
    badgeClass: string;
    questions: SessionSevenMcq[];
  }
> = {
  basic: {
    label: 'Basic',
    shortLabel: 'Basic (1–15)',
    range: 'Q1–Q15',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    questions: BASIC_MCQS,
  },
  intermediate: {
    label: 'Intermediate',
    shortLabel: 'Intermediate (16–30)',
    range: 'Q16–Q30',
    badgeClass: 'bg-blue-50 text-[#0B4EA2] border-blue-200',
    questions: INTERMEDIATE_MCQS,
  },
  advanced: {
    label: 'Advanced',
    shortLabel: 'Advanced (31–45)',
    range: 'Q31–Q45',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
    questions: ADVANCED_MCQS,
  },
};

export function SessionSevenQuizStudio({
  fontScale,
  selectedLanguage,
}: SessionSevenQuizStudioProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';

  const [activeLevel, setActiveLevel] = useState<VoucherQuizLevel>('basic');
  const [levelIndices, setLevelIndices] = useState<Record<VoucherQuizLevel, number>>({
    basic: 0,
    intermediate: 0,
    advanced: 0,
  });
  const [attempts, setAttempts] = useState<Record<string, SingleMcqAttempt>>({});

  const levelMeta = LEVEL_META[activeLevel];
  const questions = levelMeta.questions;
  const currentIdx = levelIndices[activeLevel];
  const currentQuestion = questions[currentIdx] ?? questions[0];
  const localizedCopy = isMarathi ? SESSION_07_QUIZ_MR[currentQuestion.id] : undefined;

  const currentAttempt = attempts[currentQuestion.id] ?? {
    selectedKey: null,
    submitted: false,
  };

  const isCurrentCorrect =
    currentAttempt.submitted && currentAttempt.selectedKey === currentQuestion.correctKey;

  const levelStats = useMemo(() => {
    const compute = (list: SessionSevenMcq[]) => {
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
      basic: compute(BASIC_MCQS),
      intermediate: compute(INTERMEDIATE_MCQS),
      advanced: compute(ADVANCED_MCQS),
    };
  }, [attempts]);

  const totalAnswered =
    levelStats.basic.answered +
    levelStats.intermediate.answered +
    levelStats.advanced.answered;
  const totalCorrect =
    levelStats.basic.correct +
    levelStats.intermediate.correct +
    levelStats.advanced.correct;

  const setQuestionIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(questions.length - 1, idx));
    setLevelIndices((prev) => ({ ...prev, [activeLevel]: clamped }));
  };

  const handleSelectOption = (key: VoucherMcqOptionKey) => {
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
      return;
    }
    const levelPos = LEVEL_ORDER.indexOf(activeLevel);
    if (levelPos > 0) {
      const prevLevel = LEVEL_ORDER[levelPos - 1];
      setActiveLevel(prevLevel);
      setLevelIndices((prev) => ({
        ...prev,
        [prevLevel]: LEVEL_META[prevLevel].questions.length - 1,
      }));
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setQuestionIndex(currentIdx + 1);
      return;
    }
    const levelPos = LEVEL_ORDER.indexOf(activeLevel);
    if (levelPos < LEVEL_ORDER.length - 1) {
      const nextLevel = LEVEL_ORDER[levelPos + 1];
      setActiveLevel(nextLevel);
      setLevelIndices((prev) => ({ ...prev, [nextLevel]: 0 }));
    }
  };

  const isFirstOverall = activeLevel === 'basic' && currentIdx === 0;
  const isLastOverall =
    activeLevel === 'advanced' && currentIdx === ADVANCED_MCQS.length - 1;
  const canSubmit = !currentAttempt.submitted && currentAttempt.selectedKey !== null;

  return (
    <div data-testid="session7-quiz-studio">
      {/* Compact Header & Live Scorecard */}
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold tracking-tight text-[#0A2242] leading-tight text-xl sm:text-2xl">
          Tally Prime Voucher Identification Quiz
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
            <strong className="font-mono tabular-nums font-semibold text-[#0057FF]">
              {totalAnswered}/{SESSION_07_QUIZ_MCQS.length}
            </strong>
          </span>
        </div>
      </header>

      {/* 3 Difficulty Level Tabs (Basic 15 / Intermediate 15 / Advanced 15) + Legend */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Voucher Quiz Difficulty Levels"
          className="flex w-full sm:w-auto sm:inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5"
        >
          {LEVEL_ORDER.map((lvl) => {
            const meta = LEVEL_META[lvl];
            const stats = levelStats[lvl];
            const isSelected = activeLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveLevel(lvl)}
                className={`flex-1 sm:flex-none px-2.5 sm:px-3.5 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#0057FF] text-white'
                    : 'text-slate-700 hover:bg-slate-200/60'
                }`}
              >
                <span className="hidden sm:inline">{meta.shortLabel} </span>
                <span className="sm:hidden">{meta.label} </span>
                <span className="font-mono tabular-nums opacity-90">
                  ({stats.correct}/{stats.total})
                </span>
              </button>
            );
          })}
        </div>

        {/* Inline Status Legend */}
        <div
          aria-label="Question status legend"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-slate-500"
        >
          <span className="inline-flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-[#0057FF] border border-[#0057FF] shrink-0"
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

      {/* 15-Question Jump Strip for Current Difficulty Tier */}
      <div
        aria-label={`${levelMeta.label} level question navigator`}
        className="mb-3.5 grid grid-cols-5 sm:grid-cols-15 gap-1.5"
      >
        {questions.map((q, idx) => {
          const att = attempts[q.id];
          const isCurrent = idx === currentIdx;
          const isSolvedCorrect = att?.submitted && att.selectedKey === q.correctKey;
          const isSolvedWrong = att?.submitted && att.selectedKey !== q.correctKey;

          let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            btnStyle = 'bg-[#0057FF] border-[#0057FF] text-white font-semibold';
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
              className={`h-8 w-full rounded border font-mono tabular-nums text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] cursor-pointer ${btnStyle}`}
            >
              {q.num}
            </button>
          );
        })}
      </div>

      {/* Active Transaction Question Card */}
      <section
        aria-label={`Question ${currentQuestion.num} of ${SESSION_07_QUIZ_MCQS.length}`}
        className="rounded-lg border border-amber-200/80 bg-[#FFFDF2] shadow-sm overflow-hidden"
      >
        {/* Question Meta Header */}
        <div className="px-4 sm:px-5 py-2.5 bg-amber-50/75 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 font-medium text-slate-700">
            <span className="font-mono tabular-nums font-semibold text-[#0057FF]">
              Q{currentQuestion.num} of {SESSION_07_QUIZ_MCQS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-semibold ${levelMeta.badgeClass}`}
            >
              {levelMeta.label} Level
            </span>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-600">
            Identify the Tally Prime Voucher Type
          </span>
        </div>

        {/* Transaction Box + Prompt + 4 Voucher Options */}
        <div className="p-4 sm:p-5">
          {/* Highlighted Business Transaction Strip */}
          <div className="mb-3.5 rounded-lg bg-white border border-amber-200/90 px-4 py-3 flex items-start gap-3">
            <ReceiptText
              className="w-5 h-5 text-[#0057FF] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {isMarathi ? 'व्यवहार (Transaction)' : 'Business Transaction'}
              </p>
              <p
                lang={isMarathi ? 'mr' : 'en'}
                className={`font-display font-bold text-[#0A2242] mt-0.5 leading-snug ${scaleSpec.bodyClass}`}
              >
                {localizedCopy?.transaction ?? currentQuestion.transaction}
              </p>
            </div>
          </div>

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-sm font-medium text-slate-700"
          >
            {localizedCopy?.question ?? currentQuestion.question}
          </p>

          <div
            role="radiogroup"
            aria-label={`Question ${currentQuestion.num} Tally Prime voucher choices`}
            className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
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
                  'border-[#0057FF] bg-[#E8F1FD] text-[#0B4EA2] font-semibold';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={currentAttempt.submitted}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left px-3.5 py-3 rounded-md border flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] disabled:cursor-default cursor-pointer ${cardStyle}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono tabular-nums text-xs font-semibold w-6 h-6 rounded border border-current/25 inline-flex items-center justify-center shrink-0">
                      {opt.key}
                    </span>
                    <span className="flex items-center gap-2 min-w-0 flex-wrap">
                      <span className="text-sm sm:text-[0.95rem] font-semibold leading-snug">
                        {opt.label}
                      </span>
                      {opt.shortcut && (
                        <kbd className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/90">
                          {opt.shortcut}
                        </kbd>
                      )}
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
                          ? 'bg-[#0057FF] border-[#0057FF] text-white'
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

          {/* Submit / Try Again / Prev-Next Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {!currentAttempt.submitted ? (
                <button
                  key="check-answer"
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmitAnswer}
                  className={`px-5 py-2 rounded-md text-sm font-semibold border transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#0057FF] ${
                    canSubmit
                      ? 'bg-[#0057FF] border-[#0057FF] text-white hover:bg-[#0046D6] shadow-xs cursor-pointer'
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] transition-colors cursor-pointer"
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
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev Q</span>
              </button>
              <button
                type="button"
                disabled={isLastOverall}
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] cursor-pointer"
              >
                <span>Next Q</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Detailed Bilingual Feedback Panel */}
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
                      ? 'बरोबर! तुम्ही अगदी अचूक Tally Prime Voucher Type ओळखला आहे.'
                      : 'Correct! Exact Tally Prime Voucher Type.'
                    : isMarathi
                      ? `चूक झाली — बरोबर Voucher option ${currentQuestion.correctKey} आहे (वर highlight केला आहे).`
                      : `Not quite — Option ${currentQuestion.correctKey} is the correct Tally Prime Voucher Type.`}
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
