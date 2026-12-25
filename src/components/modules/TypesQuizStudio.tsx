import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  GOLDEN_RULE_BY_TYPE,
  TYPES_QUIZZES,
  type AccountType,
} from '../../data/curriculumData';
import { TYPES_QUIZ_MR } from '../../data/marathiQuizzesData';
import { evaluateTypesQuiz } from '../../utils/quizEngine';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface TypesQuizStudioProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

interface TypesAttemptState {
  ledger1Choice: AccountType | null;
  ledger2Choice: AccountType | null;
  submitted: boolean;
}

const ACCOUNT_TYPES: AccountType[] = ['Personal', 'Real', 'Nominal'];

export function TypesQuizStudio({
  fontScale,
  selectedLanguage,
}: TypesQuizStudioProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';
  const [currentIdx, setCurrentIdx] = useState(0);
  const [attempts, setAttempts] = useState<Record<string, TypesAttemptState>>({});

  const currentQuestion = TYPES_QUIZZES[currentIdx] ?? TYPES_QUIZZES[0];
  const localizedCopy = isMarathi ? TYPES_QUIZ_MR[currentQuestion.id] : undefined;
  const currentAttempt = attempts[currentQuestion.id] ?? {
    ledger1Choice: null,
    ledger2Choice: null,
    submitted: false,
  };

  const evaluation = useMemo(() => {
    if (!currentAttempt.submitted) return null;
    return evaluateTypesQuiz(
      currentAttempt.ledger1Choice,
      currentAttempt.ledger2Choice,
      currentQuestion.ledger1.correctType,
      currentQuestion.ledger2.correctType
    );
  }, [currentAttempt, currentQuestion]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of TYPES_QUIZZES) {
      const a = attempts[q.id];
      if (a?.submitted) {
        answered += 1;
        if (
          evaluateTypesQuiz(
            a.ledger1Choice,
            a.ledger2Choice,
            q.ledger1.correctType,
            q.ledger2.correctType
          ).allCorrect
        ) {
          correct += 1;
        }
      }
    }
    return { answered, correct, total: TYPES_QUIZZES.length };
  }, [attempts]);

  const handleSelectChoice = (slot: 1 | 2, choice: AccountType) => {
    if (currentAttempt.submitted) return;
    setAttempts((prev) => {
      const existing = prev[currentQuestion.id] ?? {
        ledger1Choice: null,
        ledger2Choice: null,
        submitted: false,
      };
      return {
        ...prev,
        [currentQuestion.id]: {
          ...existing,
          ledger1Choice: slot === 1 ? choice : existing.ledger1Choice,
          ledger2Choice: slot === 2 ? choice : existing.ledger2Choice,
        },
      };
    });
  };

  const handleSubmit = () => {
    if (!currentAttempt.ledger1Choice || !currentAttempt.ledger2Choice) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...currentAttempt,
        submitted: true,
      },
    }));
  };

  const handleReset = () => {
    setAttempts((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const canSubmit =
    !currentAttempt.submitted &&
    currentAttempt.ledger1Choice !== null &&
    currentAttempt.ledger2Choice !== null;

  const renderLedgerRow = (
    slot: 1 | 2,
    ledger: typeof currentQuestion.ledger1,
    localizedReason: string | undefined,
    selected: AccountType | null,
    isCorrect: boolean | null
  ) => (
    <div className="rounded-md border border-amber-200/70 bg-amber-50/40 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-medium text-slate-500">Ledger {slot}</span>
          <h3 className="font-display font-semibold text-base text-slate-900">
            {ledger.ledgerName}
          </h3>
        </div>
        {currentAttempt.submitted && isCorrect !== null && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              isCorrect ? 'text-[#059669]' : 'text-rose-700'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isCorrect ? 'Correct' : `Incorrect · Answer: ${ledger.correctType}`}
            </span>
          </span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label={`Classify ${ledger.ledgerName}`}
        className="mt-3 grid grid-cols-3 gap-2"
      >
        {ACCOUNT_TYPES.map((typeOption) => {
          const isSelected = selected === typeOption;
          const isRightOption = ledger.correctType === typeOption;

          let btnStyle =
            'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
          if (currentAttempt.submitted) {
            if (isSelected && isRightOption) {
              btnStyle =
                'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold';
            } else if (isSelected && !isRightOption) {
              btnStyle = 'bg-rose-50 border-rose-300 text-rose-950 font-semibold';
            } else if (!isSelected && isRightOption) {
              btnStyle =
                'bg-emerald-50/70 border-emerald-300 text-emerald-900 font-semibold';
            } else {
              btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
            }
          } else if (isSelected) {
            btnStyle = 'bg-[#E8F1FD] border-[#0B63CE] text-[#0B4EA2] font-semibold';
          }

          return (
            <button
              key={typeOption}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={currentAttempt.submitted}
              onClick={() => handleSelectChoice(slot, typeOption)}
              className={`px-3 py-2.5 rounded-md border text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] disabled:cursor-default ${btnStyle}`}
            >
              <span
                aria-hidden="true"
                className={`w-3.5 h-3.5 rounded-full border inline-flex items-center justify-center shrink-0 ${
                  isSelected
                    ? currentAttempt.submitted
                      ? isRightOption
                        ? 'border-[#059669] bg-[#059669]'
                        : 'border-rose-600 bg-rose-600'
                      : 'border-[#0B63CE] bg-[#0B63CE]'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
              <span>{typeOption}</span>
            </button>
          );
        })}
      </div>

      {currentAttempt.submitted && (
        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-3 text-sm text-slate-700 leading-relaxed pt-2.5 border-t border-slate-200/80"
        >
          <strong className="text-slate-900">Justification:</strong>{' '}
          {localizedReason ?? ledger.reason}{' '}
          <span className="text-slate-500">
            (Rule: {GOLDEN_RULE_BY_TYPE[ledger.correctType]})
          </span>
        </p>
      )}
    </div>
  );

  return (
    <div>
      {/* Compact Single-Row Title & Inline Scorecard */}
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-xl sm:text-2xl">
          Ledger Classification Quiz
        </h2>

        <div className="inline-flex items-center gap-3 text-xs sm:text-[0.8125rem] bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-1.5 shrink-0">
          <span className="text-slate-500">
            Score:{' '}
            <strong className="font-mono tabular-nums font-semibold text-slate-900">
              {stats.correct}/{stats.answered}
            </strong>
          </span>
          <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
          <span className="text-slate-500">
            Attempted:{' '}
            <strong className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              {stats.answered}/{stats.total}
            </strong>
          </span>
        </div>
      </header>

      {/* Compact Row: Prompt Label + Inline Status Legend */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">
          Classify both affected ledgers as Personal, Real, or Nominal
        </span>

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

      {/* Compact 40-Question Grid (2 neat rows of 20 on desktop) */}
      <div
        aria-label="Ledger quiz question navigator"
        className="mb-3.5 grid grid-cols-10 md:grid-cols-[repeat(20,minmax(0,1fr))] gap-1"
      >
        {TYPES_QUIZZES.map((q, idx) => {
          const att = attempts[q.id];
          const isCurrent = idx === currentIdx;
          const isAllRight =
            att?.submitted &&
            evaluateTypesQuiz(
              att.ledger1Choice,
              att.ledger2Choice,
              q.ledger1.correctType,
              q.ledger2.correctType
            ).allCorrect;
          const isWrong = att?.submitted && !isAllRight;

          let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            btnStyle = 'bg-[#0B63CE] border-[#0B63CE] text-white font-semibold';
          } else if (isAllRight) {
            btnStyle = 'bg-emerald-50 border-emerald-300 text-[#059669] font-semibold';
          } else if (isWrong) {
            btnStyle = 'bg-rose-50 border-rose-300 text-rose-700 font-semibold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              aria-label={`Question ${q.num}${isCurrent ? ' (current)' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-7 w-full rounded border font-mono tabular-nums text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${btnStyle}`}
            >
              {q.num}
            </button>
          );
        })}
      </div>

      {/* Active Classification Problem */}
      <section
        aria-label={`Classification Question ${currentQuestion.num}`}
        className="rounded-md border border-amber-200/80 bg-[#FFFDF2] shadow-sm overflow-hidden"
      >
        <div className="px-4 sm:px-5 py-2.5 bg-amber-50/75 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
            Question {currentQuestion.num} of {TYPES_QUIZZES.length}
          </span>
          <span className="text-slate-600">
            Classify both ledgers below
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Business Transaction
          </p>
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className={`mt-1 font-semibold text-slate-900 ${scaleSpec.bodyClass}`}
          >
            {localizedCopy?.transactionText ?? currentQuestion.transactionText}
          </p>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3">
            {renderLedgerRow(
              1,
              currentQuestion.ledger1,
              localizedCopy?.ledger1Reason,
              currentAttempt.ledger1Choice,
              evaluation ? evaluation.ledger1Correct : null
            )}
            {renderLedgerRow(
              2,
              currentQuestion.ledger2,
              localizedCopy?.ledger2Reason,
              currentAttempt.ledger2Choice,
              evaluation ? evaluation.ledger2Correct : null
            )}
          </div>

          {/* Submit / Prev / Next Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              {!currentAttempt.submitted ? (
                <button
                  key="check-classification"
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmit}
                  className={`px-5 py-2 rounded-md text-sm font-semibold border transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#0B63CE] ${
                    canSubmit
                      ? 'bg-[#0B63CE] border-[#0B63CE] text-white hover:bg-[#094FA6] shadow-xs cursor-pointer'
                      : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Check Classification
                </button>
              ) : (
                <button
                  key="try-again-types"
                  type="button"
                  onClick={handleReset}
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
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev Q</span>
              </button>
              <button
                type="button"
                disabled={currentIdx >= TYPES_QUIZZES.length - 1}
                onClick={() =>
                  setCurrentIdx((i) => Math.min(TYPES_QUIZZES.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <span>Next Q</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Overall Explanation */}
          {currentAttempt.submitted && evaluation && (
            <div
              role="status"
              lang={isMarathi ? 'mr' : 'en'}
              className={`mt-5 rounded-md border px-5 py-4 ${
                evaluation.allCorrect
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/60 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {evaluation.allCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <p
                  className={`font-display font-semibold text-sm sm:text-base ${
                    evaluation.allCorrect ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {evaluation.allCorrect
                    ? isMarathi
                      ? 'बरोबर! दोन्ही ledgers अचूक classify केले आहेत.'
                      : 'Both ledgers classified correctly!'
                    : isMarathi
                      ? 'वर दिलेले ledger justifications एकदा नीट वाचा.'
                      : 'Review the ledger justifications above.'}
                </p>
              </div>
              <p className={`mt-2 text-slate-800 ${scaleSpec.bodyClass}`}>
                {localizedCopy?.explanation ?? currentQuestion.explanation}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
