import { Fragment, useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  FolderTree,
  ReceiptText,
  RotateCcw,
} from 'lucide-react';
import {
  SESSION_07_PRACTICAL_EXAMPLES,
  type PracticalVoucherEntry,
  type PracticalVoucherExample,
  type PracticalVoucherType,
} from '../../data/sessionSevenExamplesData';
import { formatIndianRupees } from '../../utils/quizEngine';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface SessionSevenExamplesViewProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

const VOUCHER_STYLE: Record<
  PracticalVoucherType,
  {
    text: string;
    bg: string;
    border: string;
    keyBg: string;
  }
> = {
  Receipt: {
    text: 'text-emerald-800',
    bg: 'bg-emerald-50/80',
    border: 'border-emerald-200',
    keyBg: 'bg-emerald-700 text-white',
  },
  Contra: {
    text: 'text-teal-800',
    bg: 'bg-teal-50/80',
    border: 'border-teal-200',
    keyBg: 'bg-teal-700 text-white',
  },
  Payment: {
    text: 'text-rose-800',
    bg: 'bg-rose-50/80',
    border: 'border-rose-200',
    keyBg: 'bg-rose-600 text-white',
  },
  Purchase: {
    text: 'text-orange-900',
    bg: 'bg-orange-50/80',
    border: 'border-orange-200',
    keyBg: 'bg-orange-600 text-white',
  },
  Sales: {
    text: 'text-[#0B4EA2]',
    bg: 'bg-[#EFF6FF]/90',
    border: 'border-[#BFDBFE]',
    keyBg: 'bg-[#0057FF] text-white',
  },
  Journal: {
    text: 'text-violet-800',
    bg: 'bg-violet-50/80',
    border: 'border-violet-200',
    keyBg: 'bg-violet-700 text-white',
  },
  'Debit Note': {
    text: 'text-amber-900',
    bg: 'bg-amber-50/85',
    border: 'border-amber-300',
    keyBg: 'bg-amber-700 text-white',
  },
  'Credit Note': {
    text: 'text-indigo-800',
    bg: 'bg-indigo-50/85',
    border: 'border-indigo-200',
    keyBg: 'bg-indigo-700 text-white',
  },
};

export function SessionSevenExamplesView({
  fontScale,
  selectedLanguage,
}: SessionSevenExamplesViewProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';

  const [activeExampleId, setActiveExampleId] = useState<string>(
    SESSION_07_PRACTICAL_EXAMPLES[0].id
  );
  const [practiceMode, setPracticeMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [checkedEntries, setCheckedEntries] = useState<Record<string, boolean>>({});
  const [showLedgersPanel, setShowLedgersPanel] = useState<boolean>(false);

  const activeIndex = useMemo(() => {
    const idx = SESSION_07_PRACTICAL_EXAMPLES.findIndex((e) => e.id === activeExampleId);
    return idx >= 0 ? idx : 0;
  }, [activeExampleId]);

  const activeExample: PracticalVoucherExample = SESSION_07_PRACTICAL_EXAMPLES[activeIndex];

  const handleSelectExample = (id: string) => {
    setActiveExampleId(id);
    setShowLedgersPanel(false);
  };

  // Extract unique Ledgers + Tally Groups needed in current example
  const uniqueLedgers = useMemo(() => {
    const seen = new Map<string, { ledgerName: string; tallyGroup: string; isPredefined: boolean }>();
    for (const item of activeExample.entries) {
      for (const line of item.lines) {
        const key = line.ledgerName.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.set(key, {
            ledgerName: line.ledgerName,
            tallyGroup: line.tallyGroup,
            isPredefined: key === 'cash',
          });
        }
      }
    }
    return Array.from(seen.values());
  }, [activeExample]);

  const visibleEntries: PracticalVoucherEntry[] = activeExample.entries;

  // Totals & lab progress for current example
  const { totalDr, totalCr, completedInActive } = useMemo(() => {
    let dr = 0;
    let cr = 0;
    let done = 0;
    for (const item of activeExample.entries) {
      if (checkedEntries[item.id]) done += 1;
      for (const line of item.lines) {
        if (line.dc === 'Dr') dr += line.amount;
        else cr += line.amount;
      }
    }
    return { totalDr: dr, totalCr: cr, completedInActive: done };
  }, [activeExample, checkedEntries]);

  const toggleChecked = (id: string) => {
    setCheckedEntries((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTogglePracticeMode = () => {
    setPracticeMode((prev) => {
      const next = !prev;
      if (next) {
        setRevealedIds({});
      }
      return next;
    });
  };

  const handleResetActiveChecklist = () => {
    setCheckedEntries((prev) => {
      const next = { ...prev };
      for (const item of activeExample.entries) {
        delete next[item.id];
      }
      return next;
    });
  };

  return (
    <div data-testid="session7-examples-view" className="space-y-3.5">
      {/* Row 1: Single Clean Example Dropdown + Compact Lab Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2.5">
        <div className="relative flex-1 min-w-[260px] max-w-xl">
          <label htmlFor="practical-example-select" className="sr-only">
            Select Practical Example
          </label>
          <select
            id="practical-example-select"
            value={activeExample.id}
            onChange={(e) => handleSelectExample(e.target.value)}
            className="w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3.5 pr-9 py-2.5 text-sm font-display font-bold text-[#0A2242] shadow-2xs hover:border-[#0057FF]/60 focus:outline-none focus:ring-2 focus:ring-[#0057FF] focus:border-[#0057FF] transition-colors cursor-pointer"
          >
            {SESSION_07_PRACTICAL_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title} ({ex.entries.length} Entries)
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded-md px-2.5 py-2">
            <span className="text-slate-500">Done:</span>
            <strong className="font-mono tabular-nums font-semibold text-[#0057FF]">
              {completedInActive}/{activeExample.entries.length}
            </strong>
          </div>

          <button
            type="button"
            onClick={handleTogglePracticeMode}
            data-testid="toggle-practice-mode-btn"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
              practiceMode
                ? 'bg-[#0A2242] border-[#0A2242] text-white'
                : 'bg-white border-slate-300 text-[#0A2242] hover:bg-slate-50'
            }`}
          >
            {practiceMode ? (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show Answers</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Self-Test Mode</span>
              </>
            )}
          </button>

          {completedInActive > 0 && (
            <button
              type="button"
              onClick={handleResetActiveChecklist}
              aria-label="Reset lab checklist for current example"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Print-Only Title */}
      <h2 className="hidden print:block font-serif font-bold text-xl text-[#0A2242]">
        {activeExample.title}
      </h2>

      {/* Row 2: Clean Company Name Bar directly above the table */}
      <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="w-4 h-4 text-[#0057FF] shrink-0" aria-hidden="true" />
            <span className="text-slate-600 font-medium">Company Name:</span>
            <strong className="font-display font-bold text-[#0A2242]">
              {activeExample.companyHint}
            </strong>
          </div>

          <button
            type="button"
            onClick={() => setShowLedgersPanel((v) => !v)}
            aria-expanded={showLedgersPanel}
            className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#BFDBFE] bg-white text-xs font-semibold text-[#0B4EA2] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
          >
            <FolderTree className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isMarathi ? 'लागणारे Ledgers' : 'Ledgers to Create'} ({uniqueLedgers.length})
            </span>
            {showLedgersPanel ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Optional Collapsible Ledgers List */}
        {showLedgersPanel && (
          <div className="rounded-md border border-[#BFDBFE] bg-white p-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {uniqueLedgers.map((item) => (
                <div
                  key={item.ledgerName}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-slate-200/90 bg-[#FAFBFD] text-xs"
                >
                  <span className="font-semibold text-[#0A2242] truncate">
                    {item.ledgerName}
                    {item.isPredefined && (
                      <span className="ml-1.5 font-mono text-[10px] font-medium text-emerald-700">
                        (Built-in)
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[11px] text-slate-600 shrink-0">
                    {item.tallyGroup}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Upgraded Tally Prime Voucher Register Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-300/90 bg-white shadow-xs">
        <table className={`w-full border-collapse text-left ${scaleSpec.bodyClass}`}>
          <thead>
            <tr className="bg-[#0A2242] text-white text-xs sm:text-[0.8125rem] uppercase tracking-wide">
              <th className="py-3 px-3.5 font-display font-bold w-44 border-r border-white/15">
                Voucher (Key)
              </th>
              <th className="py-3 px-2.5 font-display font-bold text-center w-16 border-r border-white/15">
                Dr/Cr
              </th>
              <th className="py-3 px-3.5 font-display font-bold border-r border-white/15">
                Ledger Name
              </th>
              <th className="py-3 px-3.5 font-display font-bold w-48 border-r border-white/15">
                Tally Group
              </th>
              <th className="py-3 px-3.5 font-display font-bold text-right w-32">
                Amount (₹)
              </th>
            </tr>
          </thead>

          <tbody>
            {visibleEntries.map((item) => {
              const vStyle = VOUCHER_STYLE[item.voucherType];
              const isChecked = Boolean(checkedEntries[item.id]);
              const isHidden = practiceMode && !revealedIds[item.id];

              return (
                <Fragment key={item.id}>
                  {/* Transaction Header Banner Row */}
                  <tr className="bg-[#FFF8F0] border-t-2 border-slate-300/90 border-b border-[#E7DDD0]">
                    <td colSpan={5} className="py-2.5 px-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          {/* Lab Practice Done Checkbox */}
                          <button
                            type="button"
                            onClick={() => toggleChecked(item.id)}
                            aria-label={`Mark transaction ${item.ref} as practiced in Tally`}
                            aria-pressed={isChecked}
                            className={`no-print w-5 h-5 rounded border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
                              isChecked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300 text-transparent hover:border-[#0057FF]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                          </button>

                          {/* Entry Reference Pill */}
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#0A2242] text-white shrink-0">
                            {item.ref}
                          </span>

                          {/* Optional Date Badge (Example 7) */}
                          {item.date && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-amber-300/90 text-amber-950 shrink-0">
                              <Calendar className="w-3 h-3 text-amber-700" aria-hidden="true" />
                              {item.date}
                            </span>
                          )}

                          {/* Transaction Description */}
                          <span
                            className={`font-display font-bold text-[#0A2242] text-sm sm:text-[0.95rem] leading-snug ${
                              isChecked ? 'line-through opacity-65' : ''
                            }`}
                          >
                            {item.description}
                          </span>

                          {/* Optional Bill Reference Tag */}
                          {item.billRef && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFF6FF] border border-[#BFDBFE] text-[#0B4EA2] shrink-0">
                              <FileText className="w-3 h-3" aria-hidden="true" />
                              {item.billRef}
                            </span>
                          )}
                        </div>

                        {/* Self-Test Reveal Toggle */}
                        {practiceMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="no-print inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#BFDBFE] bg-white text-xs font-semibold text-[#0057FF] hover:bg-[#EFF6FF] transition-colors shrink-0 cursor-pointer"
                          >
                            {isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Reveal Answer</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Hide</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>

                  {/* Hidden Self-Test Placeholder OR Full Voucher Lines + Narration */}
                  {isHidden ? (
                    <tr className="bg-white border-b border-slate-200">
                      <td colSpan={5} className="py-4 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-slate-300 bg-[#FAFBFD] text-xs sm:text-sm font-medium text-slate-600 hover:border-[#0057FF] hover:text-[#0057FF] transition-colors cursor-pointer"
                        >
                          <ReceiptText className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {isMarathi
                              ? 'आधी स्वतः Voucher, Dr/Cr व Narration विचार करा — उत्तर पाहण्यासाठी येथे क्लिक करा'
                              : 'Think of the Voucher, Dr/Cr Ledgers, Group & Narration first — click to reveal answer'}
                          </span>
                        </button>
                      </td>
                    </tr>
                  ) : (
                    <>
                      {item.lines.map((line, lineIdx) => {
                        const isDebit = line.dc === 'Dr';
                        return (
                          <tr
                            key={`${item.id}-line-${lineIdx}`}
                            className="bg-white border-b border-slate-100 hover:bg-slate-50/70 transition-colors"
                          >
                            {/* Color-Coded Voucher Cell spanning all Dr/Cr lines */}
                            {lineIdx === 0 && (
                              <td
                                rowSpan={item.lines.length}
                                className={`py-3 px-3.5 align-top border-r border-slate-200 ${vStyle.bg}`}
                              >
                                <div className="flex flex-col items-start gap-1.5">
                                  <div className="inline-flex items-center gap-1.5 flex-wrap">
                                    <span className={`font-display font-bold text-sm ${vStyle.text}`}>
                                      {item.voucherType}
                                    </span>
                                    <kbd
                                      className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded ${vStyle.keyBg}`}
                                    >
                                      {item.shortcut}
                                    </kbd>
                                  </div>
                                  {item.voucherNote && (
                                    <span className="font-mono text-[11px] text-slate-600 bg-white/80 border border-slate-200/90 rounded px-1.5 py-0.5">
                                      ({item.voucherNote})
                                    </span>
                                  )}
                                </div>
                              </td>
                            )}

                            {/* Dr / Cr Badge */}
                            <td className="py-2.5 px-2.5 text-center border-r border-slate-200">
                              <span
                                className={`inline-flex items-center justify-center w-9 py-0.5 rounded font-mono text-xs font-bold ${
                                  isDebit
                                    ? 'bg-[#EFF6FF] text-[#0057FF] border border-[#BFDBFE]'
                                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                }`}
                              >
                                {line.dc}
                              </span>
                            </td>

                            {/* Ledger Name (subtle indent for Cr lines like accounting journal) */}
                            <td className="py-2.5 px-3.5 border-r border-slate-200">
                              <span
                                className={`block font-medium text-slate-900 text-sm sm:text-[0.94rem] ${
                                  isDebit ? 'font-semibold' : 'pl-3 sm:pl-5 text-slate-800'
                                }`}
                              >
                                {!isDebit && (
                                  <span className="text-slate-400 font-normal mr-1.5 select-none">
                                    To
                                  </span>
                                )}
                                {line.ledgerName}
                              </span>
                            </td>

                            {/* Tally Group */}
                            <td className="py-2.5 px-3.5 border-r border-slate-200">
                              <span className="inline-block text-xs sm:text-[0.8125rem] font-medium text-slate-700 bg-slate-100/80 border border-slate-200/80 rounded px-2 py-0.5">
                                {line.tallyGroup}
                              </span>
                            </td>

                            {/* Amount (Right-Aligned Tabular Indian Rupees) */}
                            <td className="py-2.5 px-3.5 text-right font-mono tabular-nums font-semibold text-sm sm:text-[0.94rem] text-[#0A2242]">
                              {formatIndianRupees(line.amount)}
                            </td>
                          </tr>
                        );
                      })}

                      {/* Dedicated Tally Prime Narration Row */}
                      <tr className="bg-[#F8FAFC] border-b border-slate-200">
                        <td colSpan={5} className="py-2 px-3.5">
                          <p
                            lang={isMarathi ? 'mr' : 'en'}
                            className="text-xs sm:text-[0.82rem] text-slate-700 leading-relaxed flex items-baseline gap-2"
                          >
                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
                              Narration:
                            </span>
                            <span className="italic text-slate-700">
                              ({isMarathi ? item.narrationMr : item.narrationEn})
                            </span>
                          </p>
                        </td>
                      </tr>
                    </>
                  )}
                </Fragment>
              );
            })}
          </tbody>

          {/* Equilibrium Total Footer */}
          <tfoot>
            <tr className="bg-[#0A2242]/[0.04] border-t-2 border-slate-300 text-xs sm:text-sm font-semibold text-[#0A2242]">
              <td colSpan={3} className="py-3 px-3.5">
                {activeExample.title} — Total Booked Volume ({activeExample.entries.length}{' '}
                Vouchers)
              </td>
              <td className="py-3 px-3.5 text-right font-mono text-emerald-700">
                {totalDr === totalCr ? 'Dr = Cr Balanced ✓' : 'Check Balance'}
              </td>
              <td className="py-3 px-3.5 text-right font-mono tabular-nums font-bold text-[#0A2242]">
                {formatIndianRupees(totalDr)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Bottom Prev / Next Example Navigation */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          disabled={activeIndex === 0}
          onClick={() =>
            handleSelectExample(SESSION_07_PRACTICAL_EXAMPLES[activeIndex - 1].id)
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous Example</span>
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Example {activeExample.number} of {SESSION_07_PRACTICAL_EXAMPLES.length}
        </span>

        <button
          type="button"
          disabled={activeIndex === SESSION_07_PRACTICAL_EXAMPLES.length - 1}
          onClick={() =>
            handleSelectExample(SESSION_07_PRACTICAL_EXAMPLES[activeIndex + 1].id)
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0057FF] hover:bg-[#0046D6] text-white text-xs sm:text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <span>Next Example</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
