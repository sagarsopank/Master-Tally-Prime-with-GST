import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  HelpCircle,
  Monitor,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  GOLDEN_RULE_BY_TYPE,
  JOURNAL_CASES_DATA,
  JOURNAL_CASES_META,
  JOURNAL_CASE_KEYS,
  type AccountType,
  type ExampleMeta,
  type JournalDirection,
  type SolverMode,
} from '../../data/curriculumData';
import {
  computeJournalTotals,
  computeTestModeScore,
  formatIndianRupees,
  getLocalizedTransactionCopy,
  inferTallyVoucherType,
  validateJournalClassifications,
  validateJournalDirections,
  validateJournalLedgers,
} from '../../utils/quizEngine';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface JournalEntryStudioProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

type SolverStep = 1 | 2 | 3 | 4;

interface TxSolveRecord {
  score: number;
  wrongAttempts: number;
  completed: boolean;
}

const ACCOUNT_TYPES: AccountType[] = ['Personal', 'Real', 'Nominal'];

function getLocalizedCaseMeta(meta: ExampleMeta, lang: string) {
  if (lang === 'mr') {
    return {
      title: meta.titleMr || meta.titleEn,
      topic: meta.topicMr || meta.topicEn,
      difficulty: meta.difficultyMr || meta.difficultyEn,
    };
  }
  if (lang === 'hi') {
    return {
      title: meta.titleHi || meta.titleEn,
      topic: meta.topicHi || meta.topicEn,
      difficulty: meta.difficultyHi || meta.difficultyEn,
    };
  }
  return {
    title: meta.titleEn,
    topic: meta.topicEn,
    difficulty: meta.difficultyEn,
  };
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function JournalEntryStudio({
  fontScale,
  selectedLanguage,
}: JournalEntryStudioProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];

  const [selectedCaseKey, setSelectedCaseKey] = useState<string>(
    JOURNAL_CASE_KEYS[0] ?? 'Example 1'
  );
  const [casePickerOpen, setCasePickerOpen] = useState<boolean>(false);
  const [mode, setMode] = useState<SolverMode>('practice');
  const [txIndex, setTxIndex] = useState<number>(0);

  // Per-transaction interactive solver state
  const [step, setStep] = useState<SolverStep>(1);
  const [selectedLedgers, setSelectedLedgers] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<Partial<Record<string, AccountType>>>({});
  const [selectedDirections, setSelectedDirections] = useState<
    Partial<Record<string, JournalDirection>>
  >({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [voucherView, setVoucherView] = useState<'journal' | 'tally'>('journal');

  // Practice completion tracking (keyed by `${caseKey}:${txId}`)
  const [practiceCompleted, setPracticeCompleted] = useState<Record<string, boolean>>({});

  // Test mode tracking (per case)
  const [testRecords, setTestRecords] = useState<Record<string, TxSolveRecord>>({});
  const [currentTxWrongAttempts, setCurrentTxWrongAttempts] = useState<number>(0);
  const [testElapsedSeconds, setTestElapsedSeconds] = useState<number>(0);
  const [showScorecard, setShowScorecard] = useState<boolean>(false);

  const transactions = JOURNAL_CASES_DATA[selectedCaseKey] ?? [];
  const currentTx = transactions[txIndex] ?? transactions[0];
  const currentMeta = JOURNAL_CASES_META[selectedCaseKey];
  const localizedCase = getLocalizedCaseMeta(currentMeta, selectedLanguage);

  const txKey = `${selectedCaseKey}:${currentTx?.id ?? 0}`;

  // Timer tick during active Exam Test Mode
  useEffect(() => {
    if (mode !== 'test' || showScorecard) return;
    const intervalId = window.setInterval(() => {
      setTestElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [mode, showScorecard]);

  const resetCurrentTxInputs = () => {
    setStep(1);
    setSelectedLedgers([]);
    setSelectedTypes({});
    setSelectedDirections({});
    setShowHint(false);
    setFeedbackError(null);
    setVoucherView('journal');
    setCurrentTxWrongAttempts(0);
  };

  const handleSelectCase = (caseKey: string) => {
    setSelectedCaseKey(caseKey);
    setTxIndex(0);
    setCasePickerOpen(false);
    setShowScorecard(false);
    setTestElapsedSeconds(0);
    resetCurrentTxInputs();
  };

  const handleSwitchMode = (nextMode: SolverMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setShowScorecard(false);
    setFeedbackError(null);
    setShowHint(false);
    if (nextMode === 'test') {
      setTestElapsedSeconds(0);
      setTxIndex(0);
      resetCurrentTxInputs();
    } else {
      resetCurrentTxInputs();
    }
  };

  const handleSelectTxIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(transactions.length - 1, idx));
    setTxIndex(clamped);
    setShowScorecard(false);
    resetCurrentTxInputs();
  };

  const handleRestartTestForCase = () => {
    setTestRecords((prev) => {
      const next = { ...prev };
      for (const tx of transactions) {
        delete next[`${selectedCaseKey}:${tx.id}`];
      }
      return next;
    });
    setTestElapsedSeconds(0);
    setTxIndex(0);
    setShowScorecard(false);
    resetCurrentTxInputs();
  };

  const localizedTx = useMemo(
    () => (currentTx ? getLocalizedTransactionCopy(currentTx, selectedLanguage) : null),
    [currentTx, selectedLanguage]
  );

  const totals = useMemo(() => {
    if (!currentTx) return { totalDr: 0, totalCr: 0, isBalanced: false };
    return computeJournalTotals(
      currentTx.ledgerAmounts,
      currentTx.directions,
      currentTx.correctLedgers
    );
  }, [currentTx]);

  const tallyVoucher = useMemo(
    () => (currentTx ? inferTallyVoucherType(currentTx) : null),
    [currentTx]
  );

  // Ordered ledgers for display in Step 4 (Debits first, then Credits)
  const orderedEntryLedgers = useMemo(() => {
    if (!currentTx) return [];
    const debits = currentTx.correctLedgers.filter(
      (l) => currentTx.directions[l] === 'Dr'
    );
    const credits = currentTx.correctLedgers.filter(
      (l) => currentTx.directions[l] === 'Cr'
    );
    return [...debits, ...credits];
  }, [currentTx]);

  // Case-level exam summary stats
  const caseTestSummary = useMemo(() => {
    let completedCount = 0;
    let totalScore = 0;
    let totalWrongAttempts = 0;
    for (const tx of transactions) {
      const rec = testRecords[`${selectedCaseKey}:${tx.id}`];
      if (rec?.completed) {
        completedCount += 1;
        totalScore += rec.score;
        totalWrongAttempts += rec.wrongAttempts;
      }
    }
    const maxScore = transactions.length * 100;
    const accuracyPercent =
      completedCount > 0 ? Math.round((totalScore / (completedCount * 100)) * 100) : 0;
    return {
      completedCount,
      totalTransactions: transactions.length,
      totalScore,
      maxScore,
      totalWrongAttempts,
      accuracyPercent,
    };
  }, [selectedCaseKey, testRecords, transactions]);

  const casePracticeSolvedCount = useMemo(() => {
    let count = 0;
    for (const tx of transactions) {
      if (practiceCompleted[`${selectedCaseKey}:${tx.id}`]) count += 1;
    }
    return count;
  }, [practiceCompleted, selectedCaseKey, transactions]);

  if (!currentTx || !localizedTx || !tallyVoucher) {
    return null;
  }

  const requiredLedgerCount = currentTx.correctLedgers.length;

  const toggleLedgerOption = (ledgerName: string) => {
    if (step !== 1) return;
    setFeedbackError(null);
    setSelectedLedgers((prev) =>
      prev.includes(ledgerName)
        ? prev.filter((item) => item !== ledgerName)
        : [...prev, ledgerName]
    );
  };

  const handleCheckStep1 = () => {
    if (selectedLedgers.length !== requiredLedgerCount) {
      setFeedbackError(
        `Please select exactly ${requiredLedgerCount} affected ledgers (currently ${selectedLedgers.length} selected).`
      );
      return;
    }
    const res = validateJournalLedgers(selectedLedgers, currentTx.correctLedgers);
    if (!res.isValid) {
      if (mode === 'test') {
        setCurrentTxWrongAttempts((w) => w + 1);
        setFeedbackError(
          `Incorrect ledger selection (-30 pts penalty). Check which ${requiredLedgerCount} accounts are directly affected and try again.`
        );
      } else {
        setFeedbackError(
          `Not quite right — ${res.wrongLedgers.join(', ')} ${
            res.wrongLedgers.length === 1 ? 'is' : 'are'
          } not directly affected in this transaction. Review the transaction or open the Hint.`
        );
      }
      return;
    }
    setFeedbackError(null);
    setStep(2);
  };

  const handleCheckStep2 = () => {
    const missing = currentTx.correctLedgers.filter((l) => !selectedTypes[l]);
    if (missing.length > 0) {
      setFeedbackError('Select Personal, Real, or Nominal for every affected ledger.');
      return;
    }
    const res = validateJournalClassifications(
      selectedTypes,
      currentTx.classifications,
      currentTx.correctLedgers
    );
    if (!res.isValid) {
      if (mode === 'test') {
        setCurrentTxWrongAttempts((w) => w + 1);
        setFeedbackError(
          `Incorrect classification for ${res.incorrectLedgers.join(', ')} (-30 pts penalty). Re-check Personal / Real / Nominal.`
        );
      } else {
        setFeedbackError(
          `Re-check classification for: ${res.incorrectLedgers.join(', ')}. Remember: Persons/Banks = Personal, Assets/Cash = Real, Expenses/Incomes = Nominal.`
        );
      }
      return;
    }
    setFeedbackError(null);
    setStep(3);
  };

  const handleCheckStep3 = () => {
    const missing = currentTx.correctLedgers.filter((l) => !selectedDirections[l]);
    if (missing.length > 0) {
      setFeedbackError('Choose Debit (Dr) or Credit (Cr) for every ledger.');
      return;
    }
    const res = validateJournalDirections(
      selectedDirections,
      currentTx.directions,
      currentTx.correctLedgers
    );
    if (!res.isValid) {
      if (mode === 'test') {
        setCurrentTxWrongAttempts((w) => w + 1);
        setFeedbackError(
          `Incorrect Debit/Credit for ${res.incorrectLedgers.join(', ')} (-30 pts penalty). Apply the Golden Rules and try again.`
        );
      } else {
        setFeedbackError(
          `Re-check Dr/Cr for: ${res.incorrectLedgers.join(', ')}. Apply the Golden Rule shown next to each ledger.`
        );
      }
      return;
    }

    setFeedbackError(null);
    setStep(4);

    if (mode === 'practice') {
      setPracticeCompleted((prev) => ({ ...prev, [txKey]: true }));
    } else {
      const earnedScore = computeTestModeScore(currentTxWrongAttempts);
      setTestRecords((prev) => {
        if (prev[txKey]?.completed) return prev;
        return {
          ...prev,
          [txKey]: {
            score: earnedScore,
            wrongAttempts: currentTxWrongAttempts,
            completed: true,
          },
        };
      });
    }
  };

  const currentTestRecord = testRecords[txKey];

  const formattedCaseTitle = localizedCase.title.replace(': ', ' — ');

  return (
    <div>
      {/* Ultra-Compact Single-Row Toolbar: Title + Case Switcher + Progress/Score + Mode Toggle */}
      <header
        aria-label="Journal Studio controls"
        className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 min-w-0 w-full xl:w-auto xl:flex-1">
          <h2 className="font-display font-bold tracking-tight text-slate-900 leading-none text-base sm:text-lg whitespace-nowrap shrink-0">
            Journal Studio
          </h2>

          <button
            type="button"
            onClick={() => setCasePickerOpen((prev) => !prev)}
            aria-expanded={casePickerOpen}
            aria-label={`Switch Business Case: ${selectedCaseKey}: ${formattedCaseTitle} (${localizedCase.difficulty})`}
            className="min-w-0 flex-1 sm:flex-initial max-w-full inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-left text-xs sm:text-[0.8125rem] font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] transition-colors"
          >
            <span className="font-mono tabular-nums text-[#0B63CE] shrink-0">
              {selectedCaseKey}:
            </span>
            <span className="truncate">{formattedCaseTitle}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-500 shrink-0 transition-transform ${
                casePickerOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2 w-full xl:w-auto shrink-0">
          {mode === 'test' ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 h-8 text-xs bg-[#F8FAFC] border border-slate-200 rounded-md px-2.5 max-w-full">
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-700 font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#0B63CE]" aria-hidden="true" />
                {formatTimer(testElapsedSeconds)}
              </span>
              <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
              <span className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                {caseTestSummary.totalScore}/{caseTestSummary.maxScore}
              </span>
              <button
                type="button"
                onClick={() => setShowScorecard((prev) => !prev)}
                className="text-xs font-semibold text-[#0B63CE] hover:underline focus-visible:outline-none whitespace-nowrap"
              >
                {showScorecard ? 'Exam' : 'Scorecard'}
              </button>
            </div>
          ) : (
            <span className="inline-flex items-center h-8 font-mono tabular-nums text-xs font-semibold text-slate-600 bg-[#F8FAFC] border border-slate-200 rounded-md px-2.5 whitespace-nowrap">
              Solved: {casePracticeSolvedCount}/{transactions.length}
            </span>
          )}

          {/* Compact Guided / Exam Segmented Toggle */}
          <div
            role="tablist"
            aria-label="Journal Solver Mode"
            className="inline-flex items-center h-8 rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'practice'}
              onClick={() => handleSwitchMode('practice')}
              className={`inline-flex items-center gap-1 h-full px-2.5 rounded text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
                mode === 'practice'
                  ? 'bg-[#0B63CE] text-white'
                  : 'text-slate-700 hover:bg-slate-200/60'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Guided</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'test'}
              onClick={() => handleSwitchMode('test')}
              className={`inline-flex items-center gap-1 h-full px-2.5 rounded text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] whitespace-nowrap ${
                mode === 'test'
                  ? 'bg-[#0F2942] text-white'
                  : 'text-slate-700 hover:bg-slate-200/60'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Exam</span>
            </button>
          </div>
        </div>
      </header>

      {/* Expandable 12-Case Picker Drawer */}
      {casePickerOpen && (
        <section
          aria-label="Business case selector"
          className="mt-2 rounded-md border border-slate-200 bg-white p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
        >
          {JOURNAL_CASE_KEYS.map((caseKey) => {
            const meta = JOURNAL_CASES_META[caseKey];
            const loc = getLocalizedCaseMeta(meta, selectedLanguage);
            const isSelected = caseKey === selectedCaseKey;
            return (
              <button
                key={caseKey}
                type="button"
                onClick={() => handleSelectCase(caseKey)}
                className={`text-left px-3 py-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                  isSelected
                    ? 'bg-[#E8F1FD] border-[#93C5FD] text-[#0B4EA2]'
                    : 'bg-[#F8FAFC] border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono tabular-nums font-semibold">
                    {caseKey}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {meta.txCount} txns · {loc.difficulty}
                  </span>
                </div>
                <p className="mt-0.5 font-display font-semibold text-sm leading-snug">
                  {loc.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 truncate">{loc.topic}</p>
              </button>
            );
          })}
        </section>
      )}

      {/* Tight Transaction Jump Strip (28px height, 8px vertical margin) */}
      <div
        aria-label="Transactions in current case"
        className="my-2 flex flex-wrap items-center gap-1"
      >
        {transactions.map((tx, idx) => {
          const itemKey = `${selectedCaseKey}:${tx.id}`;
          const isCurrent = idx === txIndex && !showScorecard;
          const isSolved =
            mode === 'practice'
              ? Boolean(practiceCompleted[itemKey])
              : Boolean(testRecords[itemKey]?.completed);

          let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
          if (isCurrent) {
            btnStyle =
              mode === 'test'
                ? 'bg-[#0F2942] border-[#0F2942] text-white font-semibold'
                : 'bg-[#0B63CE] border-[#0B63CE] text-white font-semibold';
          } else if (isSolved) {
            btnStyle = 'bg-emerald-50 border-emerald-300 text-[#059669] font-semibold';
          }

          return (
            <button
              key={tx.id}
              type="button"
              onClick={() => handleSelectTxIndex(idx)}
              aria-label={`Transaction ${idx + 1}${isCurrent ? ' (current)' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`min-w-[28px] h-7 px-1.5 rounded border font-mono tabular-nums text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${btnStyle}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* ===================== EXAM SCORECARD VIEW ===================== */}
      {mode === 'test' && showScorecard ? (
        <section
          aria-label="Exam test mode scorecard"
          className="rounded-md border border-slate-200 bg-white p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <Award className="w-6 h-6 text-[#0B63CE]" aria-hidden="true" />
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Exam Scorecard — {selectedCaseKey}
                </h3>
                <p className="text-sm text-slate-500">{localizedCase.title}</p>
              </div>
            </div>
            <span className="font-mono tabular-nums text-sm font-semibold text-[#059669]">
              {caseTestSummary.completedCount === caseTestSummary.totalTransactions
                ? 'Case Exam Completed'
                : `In Progress (${caseTestSummary.completedCount}/${caseTestSummary.totalTransactions})`}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Total Score</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-slate-900">
                {caseTestSummary.totalScore} / {caseTestSummary.maxScore}
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Accuracy</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#059669]">
                {caseTestSummary.accuracyPercent}%
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Wrong Attempts</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-slate-900">
                {caseTestSummary.totalWrongAttempts}
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Elapsed Time</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#0B63CE]">
                {formatTimer(testElapsedSeconds)}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Scoring rule: Base 100 points per transaction, minus 30 points per wrong attempt (minimum 20 points per solved transaction).
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowScorecard(false)}
              className="px-4 py-2 rounded-md text-sm font-semibold bg-[#0B63CE] text-white hover:bg-[#094FA6]"
            >
              Return to Transactions
            </button>
            <button
              type="button"
              onClick={handleRestartTestForCase}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retake Case Exam</span>
            </button>
          </div>
        </section>
      ) : (
        /* ===================== ACTIVE SOLVER WORKBENCH ===================== */
        <section
          aria-label={`Transaction ${txIndex + 1} solver`}
          className="rounded-md border border-amber-200/80 bg-[#FFFDF2] shadow-sm overflow-hidden"
        >
          {/* Transaction Prompt Bar */}
          <div className="px-4 sm:px-5 py-2.5 bg-amber-50/75 border-b border-amber-200/70">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-2 font-medium">
                <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
                  Transaction {txIndex + 1} of {transactions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700">{localizedTx.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {requiredLedgerCount} Ledgers
                </span>
              </div>

              {mode === 'practice' ? (
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  aria-expanded={showHint}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B63CE] hover:text-[#094FA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] rounded px-1.5 py-0.5"
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
              ) : (
                <span className="font-mono tabular-nums text-xs font-semibold text-slate-600">
                  {currentTestRecord?.completed
                    ? `Earned: ${currentTestRecord.score} pts`
                    : `Potential: ${computeTestModeScore(currentTxWrongAttempts)} pts`}
                </span>
              )}
            </div>

            <p className={`mt-1 font-semibold text-slate-900 ${scaleSpec.bodyClass}`}>
              {localizedTx.prompt}
            </p>
            {localizedTx.secondaryPrompt && (
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                {localizedTx.secondaryPrompt}
              </p>
            )}

            {mode === 'practice' && showHint && (
              <div className="mt-2 rounded bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 text-xs sm:text-sm text-[#0B4EA2]">
                <strong className="font-semibold">Hint:</strong> {localizedTx.hint}
              </div>
            )}
          </div>

          {/* Slim 4-Step Progress Indicator */}
          <div className="px-4 sm:px-5 py-2 border-b border-amber-200/70 bg-[#FFFDF2] grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
            {[
              { num: 1 as SolverStep, label: '1. Identify Ledgers' },
              { num: 2 as SolverStep, label: '2. Classify Types' },
              { num: 3 as SolverStep, label: '3. Apply Dr / Cr' },
              { num: 4 as SolverStep, label: '4. Journal & Tally' },
            ].map((s) => {
              const isDone = step > s.num;
              const isCurrent = step === s.num;
              return (
                <div
                  key={s.num}
                  className={`px-2.5 py-1.5 rounded border flex items-center gap-1.5 font-medium ${
                    isCurrent
                      ? 'border-[#0B63CE] bg-[#E8F1FD] text-[#0B4EA2] font-semibold'
                      : isDone
                      ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                      : 'border-slate-200 bg-white text-slate-500'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="font-mono tabular-nums font-bold">{s.num}</span>
                  )}
                  <span className="truncate">{s.label.replace(/^\d+\.\s*/, '')}</span>
                </div>
              );
            })}
          </div>

          {/* Step Body */}
          <div className="p-4 sm:p-5">
            {/* Validation Error Alert */}
            {feedbackError && (
              <div
                role="alert"
                className="mb-3 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-900 flex items-start gap-2"
              >
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feedbackError}</span>
              </div>
            )}

            {/* STEP 1: IDENTIFY AFFECTED LEDGERS */}
            {step === 1 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display font-semibold text-sm sm:text-[0.95rem] text-slate-900">
                    Step 1: Select the {requiredLedgerCount} Affected Ledgers
                  </h4>
                  <span className="font-mono tabular-nums text-xs text-slate-600">
                    Selected: {selectedLedgers.length} / {requiredLedgerCount}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Available ledger options"
                  className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
                >
                  {currentTx.options.map((ledger) => {
                    const isSelected = selectedLedgers.includes(ledger);
                    return (
                      <button
                        key={ledger}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleLedgerOption(ledger)}
                        className={`text-left px-3.5 py-2.5 rounded-md border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                          isSelected
                            ? 'bg-[#E8F1FD] border-[#0B63CE] text-[#0B4EA2] font-semibold'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {ledger}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={handleCheckStep1}
                    className="px-4 py-2 rounded-md text-sm font-semibold bg-[#0B63CE] text-white hover:bg-[#094FA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] transition-colors"
                  >
                    Verify Ledgers & Continue
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: CLASSIFY ACCOUNT TYPES */}
            {step === 2 && (
              <div>
                <h4 className="font-display font-semibold text-sm sm:text-[0.95rem] text-slate-900">
                  Step 2: Classify Each Affected Ledger (Personal, Real, or Nominal)
                </h4>

                <div className="mt-3 space-y-2.5">
                  {currentTx.correctLedgers.map((ledger) => (
                    <div
                      key={ledger}
                      className="rounded-md border border-amber-200/70 bg-amber-50/40 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-slate-900">
                        {ledger}
                      </span>

                      <div
                        role="radiogroup"
                        aria-label={`Account type for ${ledger}`}
                        className="grid grid-cols-3 gap-2 sm:w-80 shrink-0"
                      >
                        {ACCOUNT_TYPES.map((typeOption) => {
                          const isSelected = selectedTypes[ledger] === typeOption;
                          return (
                            <button
                              key={typeOption}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => {
                                setFeedbackError(null);
                                setSelectedTypes((prev) => ({
                                  ...prev,
                                  [ledger]: typeOption,
                                }));
                              }}
                              className={`px-3 py-1.5 rounded border text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                                isSelected
                                  ? 'bg-[#0B63CE] border-[#0B63CE] text-white font-semibold'
                                  : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              {typeOption}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckStep2}
                    className="px-4 py-2 rounded-md text-sm font-semibold bg-[#0B63CE] text-white hover:bg-[#094FA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] transition-colors"
                  >
                    Verify Classifications & Continue
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: APPLY GOLDEN RULES & CHOOSE DR / CR */}
            {step === 3 && (
              <div>
                <h4 className="font-display font-semibold text-sm sm:text-[0.95rem] text-slate-900">
                  Step 3: Apply the Golden Rules & Choose Debit (Dr) or Credit (Cr)
                </h4>

                <div className="mt-3 space-y-2.5">
                  {currentTx.correctLedgers.map((ledger) => {
                    const accType = currentTx.classifications[ledger];
                    return (
                      <div
                        key={ledger}
                        className="rounded-md border border-amber-200/70 bg-amber-50/40 p-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display font-semibold text-sm sm:text-base text-slate-900">
                              {ledger}
                            </span>
                            <span className="text-xs font-semibold text-[#0B63CE]">
                              · {accType} Account
                            </span>
                          </div>
                          {mode === 'practice' && (
                            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                              Golden Rule: {GOLDEN_RULE_BY_TYPE[accType]}
                            </p>
                          )}
                        </div>

                        <div
                          role="radiogroup"
                          aria-label={`Direction for ${ledger}`}
                          className="grid grid-cols-2 gap-2 md:w-56 shrink-0"
                        >
                          {(['Dr', 'Cr'] as JournalDirection[]).map((dir) => {
                            const isSelected = selectedDirections[ledger] === dir;
                            return (
                              <button
                                key={dir}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => {
                                  setFeedbackError(null);
                                  setSelectedDirections((prev) => ({
                                    ...prev,
                                    [ledger]: dir,
                                  }));
                                }}
                                className={`px-3 py-1.5 rounded border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                                  isSelected
                                    ? dir === 'Dr'
                                      ? 'bg-[#0B63CE] border-[#0B63CE] text-white'
                                      : 'bg-[#059669] border-[#059669] text-white'
                                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                {dir === 'Dr' ? 'Debit (Dr)' : 'Credit (Cr)'}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={handleCheckStep3}
                    className="px-4 py-2 rounded-md text-sm font-semibold bg-[#059669] text-white hover:bg-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] transition-colors"
                  >
                    Post Final Journal Entry
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: FINAL JOURNAL / TALLY PRIME VOUCHER PREVIEW */}
            {step === 4 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 text-[#059669]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h4 className="font-display font-bold text-base text-emerald-950">
                      {mode === 'test' && currentTestRecord
                        ? `Entry Verified · Score Earned: ${currentTestRecord.score} / 100 pts`
                        : 'Balanced Journal Entry Verified'}
                    </h4>
                  </div>

                  {/* Toggle Journal Book vs Tally Prime Voucher Screen */}
                  <div
                    role="tablist"
                    aria-label="Entry preview format"
                    className="inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={voucherView === 'journal'}
                      onClick={() => setVoucherView('journal')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                        voucherView === 'journal'
                          ? 'bg-white text-[#0B4EA2] shadow-xs border border-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Journal Book</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={voucherView === 'tally'}
                      onClick={() => setVoucherView('tally')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                        voucherView === 'tally'
                          ? 'bg-[#0F2942] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tally Prime Voucher</span>
                    </button>
                  </div>
                </div>

                {/* Journal Book Table */}
                {voucherView === 'journal' ? (
                  <div className="overflow-x-auto rounded-md border border-slate-200">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Particulars</th>
                          <th className="py-3 px-4">Account Type</th>
                          <th className="py-3 px-4 text-right">Debit (₹)</th>
                          <th className="py-3 px-4 text-right">Credit (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {orderedEntryLedgers.map((ledger) => {
                          const dir = currentTx.directions[ledger];
                          const accType = currentTx.classifications[ledger];
                          const amt = currentTx.ledgerAmounts[ledger] ?? '—';
                          return (
                            <tr key={ledger}>
                              <td className="py-3 px-4 font-medium text-slate-900">
                                {dir === 'Cr' ? (
                                  <span className="pl-6 inline-block text-slate-800">
                                    To {ledger}
                                  </span>
                                ) : (
                                  <span>
                                    {ledger}{' '}
                                    <span className="font-mono text-xs font-semibold text-[#0B63CE]">
                                      Dr.
                                    </span>
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-xs font-medium text-slate-600">
                                {accType}
                              </td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                                {dir === 'Dr' ? amt : '—'}
                              </td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                                {dir === 'Cr' ? amt : '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-[#F8FAFC] border-t-2 border-slate-300 font-semibold text-slate-900">
                          <td colSpan={2} className="py-3 px-4 text-xs sm:text-sm">
                            Double-Entry Equilibrium Check{' '}
                            <span className="text-[#059669] ml-1">
                              ({totals.isBalanced ? 'Balanced: Total Dr = Total Cr' : 'Check totals'})
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums">
                            {formatIndianRupees(totals.totalDr)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums">
                            {formatIndianRupees(totals.totalCr)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                ) : (
                  /* Authentic Tally Prime Style Accounting Voucher Preview */
                  <div className="rounded-md border border-[#1E3A5F] bg-[#F4F8FB] overflow-hidden font-mono text-xs sm:text-sm">
                    <div className="bg-[#0F2942] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold">
                        Accounting Voucher Creation · {tallyVoucher.voucherName} ({tallyVoucher.shortcutKey})
                      </span>
                      <span className="text-sky-200 text-xs">
                        No. {txIndex + 1} · {currentMeta.titleEn.split(':')[0]}
                      </span>
                    </div>

                    <div className="overflow-x-auto bg-white">
                      <div className="p-4 space-y-2 min-w-[440px]">
                        <div className="grid grid-cols-[54px_1fr_110px_110px] gap-2 pb-2 border-b border-slate-300 text-xs font-bold text-slate-600">
                          <span>Dr/Cr</span>
                          <span>Particulars</span>
                          <span className="text-right">Debit</span>
                          <span className="text-right">Credit</span>
                        </div>
                        {orderedEntryLedgers.map((ledger) => {
                          const dir = currentTx.directions[ledger];
                          const amt = currentTx.ledgerAmounts[ledger] ?? '—';
                          return (
                            <div
                              key={ledger}
                              className="grid grid-cols-[54px_1fr_110px_110px] gap-2 py-1 text-slate-900"
                            >
                              <span className="font-bold text-[#0B4EA2]">{dir}</span>
                              <span className="font-semibold">{ledger}</span>
                              <span className="text-right tabular-nums">
                                {dir === 'Dr' ? amt : ''}
                              </span>
                              <span className="text-right tabular-nums">
                                {dir === 'Cr' ? amt : ''}
                              </span>
                            </div>
                          );
                        })}
                        <div className="pt-3 mt-3 border-t border-slate-200 grid grid-cols-[1fr_110px_110px] gap-2 font-bold text-slate-900">
                          <span className="text-xs font-sans font-normal text-slate-600">
                            Narration: Being {currentTx.category.toLowerCase()} recorded.
                          </span>
                          <span className="text-right tabular-nums border-t border-b border-slate-400 py-0.5">
                            {formatIndianRupees(totals.totalDr)}
                          </span>
                          <span className="text-right tabular-nums border-t border-b border-slate-400 py-0.5">
                            {formatIndianRupees(totals.totalCr)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Localized Accounting Explanation */}
                <div className="mt-4 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3.5">
                  <p className="font-display text-xs font-semibold text-[#0B4EA2] uppercase tracking-wider">
                    Accounting Explanation
                  </p>
                  <p className={`mt-1 text-slate-800 ${scaleSpec.bodyClass}`}>
                    {localizedTx.explanation}
                  </p>
                </div>

                {/* Reset or Advance */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={resetCurrentTxInputs}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Solve Again</span>
                  </button>

                  {txIndex < transactions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleSelectTxIndex(txIndex + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold bg-[#0B63CE] text-white hover:bg-[#094FA6]"
                    >
                      <span>Next Transaction</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : mode === 'test' ? (
                    <button
                      type="button"
                      onClick={() => setShowScorecard(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold bg-[#059669] text-white hover:bg-[#047857]"
                    >
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>View Final Scorecard</span>
                    </button>
                  ) : null}
                </div>
              </div>
            )}

            {/* Transaction Prev / Next Bar */}
            <div className="mt-4 pt-3 border-t border-amber-200/70 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={txIndex === 0}
                onClick={() => handleSelectTxIndex(txIndex - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev Transaction</span>
              </button>

              <span className="font-mono tabular-nums text-xs text-slate-500">
                Tx {txIndex + 1} / {transactions.length}
              </span>

              <button
                type="button"
                disabled={txIndex >= transactions.length - 1}
                onClick={() => handleSelectTxIndex(txIndex + 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Next Transaction</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
