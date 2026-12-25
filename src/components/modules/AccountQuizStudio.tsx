import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  ACCOUNT_PART_A_MCQS,
  ACCOUNT_PART_B_MCQS,
  type AccountMCQ,
  type AccountQuizPart,
} from '../../data/curriculumData';
import { ACCOUNT_QUIZ_MR } from '../../data/marathiQuizzesData';
import { evaluateAccountMcq } from '../../utils/quizEngine';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface AccountQuizStudioProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

interface QuestionAttemptState {
  selectedKeys: string[];
  submitted: boolean;
}

export function AccountQuizStudio({
  fontScale,
  selectedLanguage,
}: AccountQuizStudioProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';
  const [activePart, setActivePart] = useState<AccountQuizPart>('A');
  const [partIndices, setPartIndices] = useState<Record<AccountQuizPart, number>>({
    A: 0,
    B: 0,
  });
  const [attempts, setAttempts] = useState<Record<string, QuestionAttemptState>>({});

  const questions: AccountMCQ[] =
    activePart === 'A' ? ACCOUNT_PART_A_MCQS : ACCOUNT_PART_B_MCQS;
  const currentIdx = partIndices[activePart];
  const currentQuestion = questions[currentIdx] ?? questions[0];
  const localizedCopy = isMarathi ? ACCOUNT_QUIZ_MR[currentQuestion.id] : undefined;

  const currentAttempt = attempts[currentQuestion.id] ?? {
    selectedKeys: [],
    submitted: false,
  };

  const evaluation = useMemo(() => {
    if (!currentAttempt.submitted) return null;
    return evaluateAccountMcq(currentAttempt.selectedKeys, currentQuestion.correctKeys);
  }, [currentAttempt, currentQuestion]);

  const partStats = useMemo(() => {
    const compute = (list: AccountMCQ[]) => {
      let answered = 0;
      let correct = 0;
      for (const q of list) {
        const a = attempts[q.id];
        if (a?.submitted) {
          answered += 1;
          if (evaluateAccountMcq(a.selectedKeys, q.correctKeys).isExactMatch) {
            correct += 1;
          }
        }
      }
      return { answered, correct, total: list.length };
    };
    return {
      A: compute(ACCOUNT_PART_A_MCQS),
      B: compute(ACCOUNT_PART_B_MCQS),
    };
  }, [attempts]);

  const totalAnswered = partStats.A.answered + partStats.B.answered;
  const totalCorrect = partStats.A.correct + partStats.B.correct;

  const setQuestionIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(questions.length - 1, idx));
    setPartIndices((prev) => ({ ...prev, [activePart]: clamped }));
  };

  const handleToggleOption = (optionKey: string) => {
    if (currentAttempt.submitted) return;
    setAttempts((prev) => {
      const existing = prev[currentQuestion.id] ?? { selectedKeys: [], submitted: false };
      const exists = existing.selectedKeys.includes(optionKey);
      let nextKeys: string[];
      if (exists) {
        nextKeys = existing.selectedKeys.filter((k) => k !== optionKey);
      } else {
        if (existing.selectedKeys.length >= currentQuestion.targetCount) {
          // Replace oldest selection if user reaches limit so selection remains smooth
          nextKeys = [...existing.selectedKeys.slice(1), optionKey];
        } else {
          nextKeys = [...existing.selectedKeys, optionKey];
        }
      }
      return {
        ...prev,
        [currentQuestion.id]: { selectedKeys: nextKeys, submitted: false },
      };
    });
  };

  const handleSubmitAnswer = () => {
    if (currentAttempt.selectedKeys.length !== currentQuestion.targetCount) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selectedKeys: currentAttempt.selectedKeys,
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

  const canSubmit =
    !currentAttempt.submitted &&
    currentAttempt.selectedKeys.length === currentQuestion.targetCount;

  return (
    <div>
      {/* Compact Single-Row Title & Inline Scorecard */}
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-xl sm:text-2xl">
          Account Identification Quiz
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
              {totalAnswered}/40
            </strong>
          </span>
        </div>
      </header>

      {/* Slim Part A / Part B Segmented Tabs + Inline Status Legend on One Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Account Quiz Parts"
          className="inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePart === 'A'}
            onClick={() => setActivePart('A')}
            className={`px-3 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
              activePart === 'A'
                ? 'bg-[#0B63CE] text-white'
                : 'text-slate-700 hover:bg-slate-200/60'
            }`}
          >
            Part A: Basic{' '}
            <span className="font-mono tabular-nums opacity-90">
              ({partStats.A.correct}/{partStats.A.total})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activePart === 'B'}
            onClick={() => setActivePart('B')}
            className={`px-3 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
              activePart === 'B'
                ? 'bg-[#0B63CE] text-white'
                : 'text-slate-700 hover:bg-slate-200/60'
            }`}
          >
            Part B: Advanced{' '}
            <span className="font-mono tabular-nums opacity-90">
              ({partStats.B.correct}/{partStats.B.total})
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

      {/* Single-Row Question Jump Strip (all 20 on one row on desktop) */}
      <div
        aria-label={`Part ${activePart} question navigator`}
        className="mb-3.5 grid grid-cols-10 md:grid-cols-[repeat(20,minmax(0,1fr))] gap-1"
      >
        {questions.map((q, idx) => {
          const att = attempts[q.id];
          const isCurrent = idx === currentIdx;
          const isSolvedCorrect =
            att?.submitted &&
            evaluateAccountMcq(att.selectedKeys, q.correctKeys).isExactMatch;
          const isSolvedWrong = att?.submitted && !isSolvedCorrect;

          let btnStyle =
            'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            btnStyle =
              'bg-[#0B63CE] border-[#0B63CE] text-white font-semibold';
          } else if (isSolvedCorrect) {
            btnStyle =
              'bg-emerald-50 border-emerald-300 text-[#059669] font-semibold';
          } else if (isSolvedWrong) {
            btnStyle =
              'bg-rose-50 border-rose-300 text-rose-700 font-semibold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setQuestionIndex(idx)}
              aria-label={`Question ${q.num}${isCurrent ? ' (current)' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-7 w-full rounded border font-mono tabular-nums text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${btnStyle}`}
            >
              {q.num}
            </button>
          );
        })}
      </div>

      {/* Active Question Card */}
      <section
        aria-label={`Part ${activePart} Question ${currentQuestion.num}`}
        className="rounded-md border border-amber-200/80 bg-[#FFFDF2] shadow-sm overflow-hidden"
      >
        {/* Question Meta Header */}
        <div className="px-4 sm:px-5 py-2.5 bg-amber-50/75 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 font-medium text-slate-700">
            <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              Part {currentQuestion.part} · Q{currentQuestion.num} of {questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-900">
              {currentQuestion.targetCountText}
            </span>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-600">
            Selected: {currentAttempt.selectedKeys.length} / {currentQuestion.targetCount}
          </span>
        </div>

        {/* Question Prompt & Options */}
        <div className="p-4 sm:p-5">
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className={`font-semibold text-slate-900 ${scaleSpec.bodyClass}`}
          >
            {localizedCopy?.transactionText ?? currentQuestion.transactionText}
          </p>
          <p lang={isMarathi ? 'mr' : 'en'} className="mt-1 text-sm text-slate-600">
            {isMarathi ? (
              <>
                या business transaction मध्ये affect होणारे बरोबर{' '}
                <strong className="font-semibold text-slate-900">
                  {currentQuestion.targetCount} accounts
                </strong>{' '}
                निवडा आणि Check Answer वर click करा.
              </>
            ) : (
              <>
                Choose exactly{' '}
                <strong className="font-semibold text-slate-900">
                  {currentQuestion.targetCount} accounts
                </strong>{' '}
                affected by this business transaction, then click Check Answer.
              </>
            )}
          </p>

          <div
            role="group"
            aria-label="Account choices"
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          >
            {currentQuestion.options.map((opt) => {
              const isSelected = currentAttempt.selectedKeys.includes(opt.key);
              const isCorrectOption = currentQuestion.correctKeys.includes(opt.key);

              let cardStyle =
                'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
              let statusBadge: { text: string; color: string; icon: 'ok' | 'bad' | 'missed' } | null =
                null;

              if (currentAttempt.submitted) {
                if (isSelected && isCorrectOption) {
                  cardStyle = 'border-emerald-300 bg-emerald-50 text-emerald-950 font-medium';
                  statusBadge = { text: 'Correct', color: 'text-[#059669]', icon: 'ok' };
                } else if (isSelected && !isCorrectOption) {
                  cardStyle = 'border-rose-300 bg-rose-50 text-rose-950 font-medium';
                  statusBadge = { text: 'Incorrect', color: 'text-rose-700', icon: 'bad' };
                } else if (!isSelected && isCorrectOption) {
                  cardStyle = 'border-amber-300 bg-amber-50 text-amber-950 font-medium';
                  statusBadge = { text: 'Missed', color: 'text-amber-700', icon: 'missed' };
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
                  aria-pressed={isSelected}
                  disabled={currentAttempt.submitted}
                  onClick={() => handleToggleOption(opt.key)}
                  className={`w-full text-left px-3.5 py-3 rounded-md border flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] disabled:cursor-default ${cardStyle}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono tabular-nums text-xs font-semibold w-6 h-6 rounded border border-current/25 inline-flex items-center justify-center shrink-0">
                      {opt.key}
                    </span>
                    <span className="text-sm sm:text-[0.95rem]">{opt.label}</span>
                  </span>

                  {statusBadge ? (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${statusBadge.color}`}
                    >
                      {statusBadge.icon === 'ok' && (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {statusBadge.icon === 'bad' && (
                        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {statusBadge.icon === 'missed' && (
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{statusBadge.text}</span>
                    </span>
                  ) : !currentAttempt.submitted ? (
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded border inline-flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#0B63CE] border-[#0B63CE] text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Submit / Reset Controls */}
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
                disabled={currentIdx === 0}
                onClick={() => setQuestionIndex(currentIdx - 1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev Q</span>
              </button>
              <button
                type="button"
                disabled={currentIdx >= questions.length - 1}
                onClick={() => setQuestionIndex(currentIdx + 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <span>Next Q</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Explanation Panel after Submission */}
          {currentAttempt.submitted && evaluation && (
            <div
              role="status"
              lang={isMarathi ? 'mr' : 'en'}
              className={`mt-5 rounded-md border px-5 py-4 ${
                evaluation.isExactMatch
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/60 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {evaluation.isExactMatch ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <p
                  className={`font-display font-semibold text-sm sm:text-base ${
                    evaluation.isExactMatch ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {evaluation.isExactMatch
                    ? isMarathi
                      ? 'बरोबर! सर्व affected accounts अचूक ओळखले आहेत.'
                      : 'Correct! All affected accounts identified accurately.'
                    : isMarathi
                      ? 'थोडी चूक झाली — वर highlight केलेले बरोबर accounts एकदा पहा.'
                      : 'Not quite — review the correct accounts highlighted above.'}
                </p>
              </div>
              <p className={`mt-2 text-slate-800 ${scaleSpec.bodyClass}`}>
                {localizedCopy?.explanation ?? currentQuestion.explanation}
              </p>
              {(localizedCopy?.keyTakeaway ?? currentQuestion.keyTakeaway) && (
                <p className="mt-2.5 pt-2.5 border-t border-slate-200/80 text-sm font-medium text-slate-700">
                  <strong className="text-slate-900">Key Takeaway:</strong>{' '}
                  {localizedCopy?.keyTakeaway ?? currentQuestion.keyTakeaway}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
