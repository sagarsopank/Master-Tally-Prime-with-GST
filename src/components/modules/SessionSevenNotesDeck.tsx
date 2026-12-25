import { useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Keyboard,
  Layers,
  ReceiptText,
} from 'lucide-react';
import {
  OTHER_TALLY_VOUCHERS,
  TALLY_ACCOUNTING_VOUCHERS,
  VOUCHER_TRAPS,
  type TallyVoucherGuide,
} from '../../data/sessionSevenNotesData';
import type { FontScaleKey } from '../../utils/viewerState';
import {
  SLIDE_TYPE_SCALES,
  SlideDeckViewer,
  type PresentationSlide,
  type SlideTypographyScale,
} from './SlideDeckViewer';

interface SessionSevenNotesDeckProps {
  deckId: string;
  sessionNumber: string;
  subItemCode: string;
  subItemTitle: string;
  topicTitle: string;
  fontScale: FontScaleKey;
  selectedLanguage: string;
  onSelectLanguage?: (code: string) => void;
  slideshowTrigger?: number;
}

const TONE_STYLES: Record<
  TallyVoucherGuide['badgeTone'],
  { keyBg: string; border: string; tint: string; label: string }
> = {
  blue: {
    keyBg: 'bg-[#0057FF] text-white',
    border: 'border-[#BFDBFE]',
    tint: 'bg-[#EFF6FF]/60',
    label: 'text-[#0B4EA2]',
  },
  rose: {
    keyBg: 'bg-rose-600 text-white',
    border: 'border-rose-200',
    tint: 'bg-rose-50/55',
    label: 'text-rose-800',
  },
  emerald: {
    keyBg: 'bg-emerald-700 text-white',
    border: 'border-emerald-200',
    tint: 'bg-emerald-50/55',
    label: 'text-emerald-800',
  },
  violet: {
    keyBg: 'bg-violet-700 text-white',
    border: 'border-violet-200',
    tint: 'bg-violet-50/55',
    label: 'text-violet-800',
  },
  teal: {
    keyBg: 'bg-teal-700 text-white',
    border: 'border-teal-200',
    tint: 'bg-teal-50/55',
    label: 'text-teal-800',
  },
  indigo: {
    keyBg: 'bg-indigo-700 text-white',
    border: 'border-indigo-200',
    tint: 'bg-indigo-50/55',
    label: 'text-indigo-800',
  },
  amber: {
    keyBg: 'bg-amber-600 text-white',
    border: 'border-amber-200',
    tint: 'bg-amber-50/60',
    label: 'text-amber-900',
  },
  orange: {
    keyBg: 'bg-orange-600 text-white',
    border: 'border-orange-200',
    tint: 'bg-orange-50/55',
    label: 'text-orange-900',
  },
};

function VoucherDetailSlide({
  voucher,
  isMarathi,
  t,
}: {
  voucher: TallyVoucherGuide;
  isMarathi: boolean;
  t: SlideTypographyScale;
}) {
  const tone = TONE_STYLES[voucher.badgeTone];

  return (
    <div className="space-y-4">
      {/* Header Row with Shortcut Badge */}
      <div className="border-b border-[#E5DDD2] pb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className={`font-display text-xs font-bold uppercase tracking-[0.07em] ${tone.label}`}>
            Voucher {String(voucher.number).padStart(2, '0')} of 08 · {voucher.category}
          </p>
          <h3 className={`font-serif font-bold text-[#0A2242] mt-0.5 leading-tight ${t.slideHeading}`}>
            {voucher.name}
          </h3>
          <p lang={isMarathi ? 'mr' : 'en'} className={`text-[#0A2242]/75 font-medium mt-0.5 ${t.small}`}>
            {isMarathi ? voucher.taglineMr : voucher.taglineEn}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-2xs shrink-0">
          <Keyboard className="w-4 h-4 text-[#0A2242]/70" aria-hidden="true" />
          <span className="text-xs font-medium text-slate-500">Shortcut</span>
          <kbd className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${tone.keyBg}`}>
            {voucher.shortcut}
          </kbd>
        </div>
      </div>

      {/* Explanation + Golden Rule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-7 rounded-lg border border-slate-200/90 bg-white/90 px-4 py-3">
          <p className="font-display text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {isMarathi ? 'सविस्तर माहिती (Explanation)' : 'What It Records'}
          </p>
          <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-800 mt-1 leading-relaxed ${t.cardBody}`}>
            {isMarathi ? voucher.explanationMr : voucher.explanationEn}
          </p>
        </div>

        <div className={`lg:col-span-5 rounded-lg border ${tone.border} ${tone.tint} px-4 py-3 flex flex-col justify-between gap-2`}>
          <div>
            <p className={`font-display text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${tone.label}`}>
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {isMarathi ? 'ओळखण्याचा सोपा नियम' : 'Golden Rule'}
            </p>
            <p lang={isMarathi ? 'mr' : 'en'} className={`text-[#0A2242] font-medium mt-1 leading-snug ${t.small}`}>
              {isMarathi ? voucher.goldenRuleMr : voucher.goldenRuleEn}
            </p>
          </div>
          <p lang={isMarathi ? 'mr' : 'en'} className="text-[11.5px] text-amber-950 bg-amber-50/90 border border-amber-200/80 rounded px-2.5 py-1.5 leading-snug">
            <strong className="font-semibold">
              {isMarathi ? 'सावधान:' : 'Watch out:'}
            </strong>{' '}
            {isMarathi ? voucher.watchOutMr : voucher.watchOutEn}
          </p>
        </div>
      </div>

      {/* 3 Practical Transaction Examples */}
      <div>
        <p className="font-display text-xs font-bold text-[#0A2242] mb-2 flex items-center gap-1.5">
          <ReceiptText className="w-4 h-4 text-[#0057FF]" aria-hidden="true" />
          {isMarathi
            ? '3 व्यावहारिक उदाहरणे (3 Transaction Examples)'
            : '3 Real-World Transaction Examples'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {voucher.examples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200/90 bg-white p-3.5 flex flex-col justify-between gap-2.5 shadow-2xs"
            >
              <div>
                <p className={`font-mono text-[11px] font-bold ${tone.label}`}>
                  Example 0{idx + 1}
                </p>
                <p
                  lang={isMarathi ? 'mr' : 'en'}
                  className={`font-semibold text-[#0A2242] mt-1 leading-snug ${t.small}`}
                >
                  {isMarathi ? ex.transactionMr : ex.transactionEn}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <p className="font-mono text-[11px] text-[#0F2942] bg-[#F4F7FC] border border-slate-200/80 rounded px-2 py-1 leading-snug">
                  {ex.entrySummary}
                </p>
                <p lang={isMarathi ? 'mr' : 'en'} className="text-[11.5px] text-slate-600 leading-snug">
                  {isMarathi ? ex.reasonMr : ex.reasonEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SessionSevenNotesDeck({
  deckId,
  sessionNumber,
  subItemCode,
  subItemTitle,
  topicTitle,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger,
}: SessionSevenNotesDeckProps) {
  const isMarathi = selectedLanguage === 'mr';
  const t = SLIDE_TYPE_SCALES[fontScale];

  const slides: PresentationSlide[] = useMemo(() => {
    const voucherSlides: PresentationSlide[] = TALLY_ACCOUNTING_VOUCHERS.map((voucher) => ({
      id: `s7-slide-${String(voucher.number + 1).padStart(2, '0')}-${voucher.id}`,
      title: `${voucher.number + 1}. ${voucher.name} (${voucher.shortcut})`,
      content: <VoucherDetailSlide voucher={voucher} isMarathi={isMarathi} t={t} />,
    }));

    return [
      // SLIDE 1: Overview of All Voucher Types in Tally Prime
      {
        id: 's7-slide-01-overview',
        title: '1. Tally Prime Voucher Types Overview',
        content: (
          <div className="space-y-4">
            <div className="border-b border-[#E5DDD2] pb-3.5 flex flex-wrap items-end justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] text-[#0057FF]">
                  SESSION 07 / TALLY PRIME VOUCHER ENTRY
                </p>
                <h3 className={`font-serif font-bold text-[#0A2242] mt-1 leading-tight ${t.coverTitle}`}>
                  Tally Prime Voucher Types
                </h3>
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-[#0A2242]/80 mt-1.5 ${t.body}`}>
                  {isMarathi
                    ? 'Tally Prime मध्ये प्रत्येक आर्थिक व्यवहार (transaction) त्याच्या स्वरूपाप्रमाणे योग्य Voucher Type मध्ये नोंदवावा लागतो. योग्य voucher निवडल्यावर Balance Sheet, P&L, Stock आणि GST रिपोर्ट्स आपोआप अचूक तयार होतात.'
                    : 'Every business transaction in Tally Prime is recorded inside a specific Voucher Type. Choosing the right voucher automatically updates your Balance Sheet, Profit & Loss A/c, Stock Summary, and GST returns.'}
                </p>
              </div>
              <p className="font-mono text-xs font-semibold text-[#0A2242] bg-white border border-[#D8E2F0] rounded-lg px-3 py-1.5 shrink-0">
                Gateway of Tally → Vouchers (V)
              </p>
            </div>

            {/* 8 Accounting Vouchers Quick Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TALLY_ACCOUNTING_VOUCHERS.map((v) => {
                const tone = TONE_STYLES[v.badgeTone];
                return (
                  <div
                    key={v.id}
                    className={`rounded-lg border ${tone.border} bg-white/95 p-3 flex flex-col justify-between gap-1.5`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        0{v.number}
                      </span>
                      <kbd className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${tone.keyBg}`}>
                        {v.shortcut}
                      </kbd>
                    </div>
                    <p className="font-serif font-bold text-sm sm:text-[0.95rem] text-[#0A2242] leading-snug">
                      {v.name.replace(' Voucher', '')}
                    </p>
                    <p lang={isMarathi ? 'mr' : 'en'} className="text-[11px] text-slate-600 leading-snug line-clamp-2">
                      {isMarathi ? v.taglineMr : v.taglineEn}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg border border-slate-200/90 bg-white/90 px-4 py-2.5 flex items-center gap-3">
              <FileSpreadsheet className="w-4.5 h-4.5 text-[#0057FF] shrink-0" aria-hidden="true" />
              <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-700 ${t.small}`}>
                <strong className="text-[#0A2242]">
                  {isMarathi ? 'F10 (Other Vouchers):' : 'Tip — Press F10 (Other Vouchers):'}
                </strong>{' '}
                {isMarathi
                  ? 'Credit Note, Debit Note, Stock Journal किंवा Order Vouchers लगेच उघडण्यासाठी Voucher स्क्रीनवर F10 दाबा.'
                  : 'From any voucher screen, press F10 to view and switch to Credit Note, Debit Note, Inventory, Order, or Non-Accounting vouchers.'}
              </p>
            </div>
          </div>
        ),
      },

      // SLIDES 2–9: Dedicated Slides for All 8 Accounting Voucher Types (each with 3 examples)
      ...voucherSlides,

      // SLIDE 10: Inventory, Order & Non-Accounting Vouchers
      {
        id: 's7-slide-10-other-vouchers',
        title: '10. Inventory, Order & Non-Accounting Vouchers',
        content: (
          <div className="space-y-4">
            <div className="border-b border-[#E5DDD2] pb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.07em] text-[#0057FF]">
                  Beyond Core Accounting · Press F10 in Tally Prime
                </p>
                <h3 className={`font-serif font-bold text-[#0A2242] mt-0.5 ${t.slideHeading}`}>
                  Inventory, Order &amp; Non-Accounting Vouchers
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0A2242] bg-white border border-slate-200 rounded-md px-2.5 py-1">
                <Layers className="w-3.5 h-3.5 text-[#0057FF]" aria-hidden="true" />
                F10 → Show Inactive
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {OTHER_TALLY_VOUCHERS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-lg border border-slate-200/90 bg-white p-4 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0057FF]">
                        {item.group} Voucher
                      </span>
                      <kbd className="font-mono text-[11px] font-bold text-[#0A2242] bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2 py-0.5">
                        {item.shortcut}
                      </kbd>
                    </div>
                    <h4 className={`font-serif font-bold text-[#0A2242] mt-1 ${t.cardTitle}`}>
                      {item.name}
                    </h4>
                    <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-700 mt-1 leading-relaxed ${t.small}`}>
                      {isMarathi ? item.purposeMr : item.purposeEn}
                    </p>
                  </div>

                  <div className="rounded bg-[#F8FAFC] border border-slate-200/80 px-3 py-2">
                    <p lang={isMarathi ? 'mr' : 'en'} className="text-xs text-slate-700">
                      <strong className="text-[#0A2242]">
                        {isMarathi ? 'उदाहरण:' : 'Example:'}
                      </strong>{' '}
                      {isMarathi ? item.exampleMr : item.exampleEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },

      // SLIDE 11: Classic Tally Prime Voucher Traps Cheat Sheet
      {
        id: 's7-slide-11-traps',
        title: '11. 5 Classic Exam & Practical Traps to Master',
        content: (
          <div className="space-y-4">
            <div className="border-b border-[#E5DDD2] pb-3">
              <p className="font-display text-xs font-bold uppercase tracking-[0.07em] text-amber-700 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                High-Accuracy Revision · Before Attempting the 45-Question Quiz
              </p>
              <h3 className={`font-serif font-bold text-[#0A2242] mt-0.5 ${t.slideHeading}`}>
                5 Tricky Transactions Students Commonly Confuse
              </h3>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className={`w-full border-collapse text-left ${t.small}`}>
                <thead>
                  <tr className="bg-[#0A2242] text-white">
                    <th className="py-2.5 px-3.5 font-display font-semibold border-r border-white/15">
                      {isMarathi ? 'व्यवहार (Transaction Scenario)' : 'Transaction Scenario'}
                    </th>
                    <th className="py-2.5 px-3 font-display font-semibold w-36 border-r border-white/15">
                      Common Mistake
                    </th>
                    <th className="py-2.5 px-3 font-display font-semibold w-36 border-r border-white/15">
                      Correct Voucher
                    </th>
                    <th className="py-2.5 px-3.5 font-display font-semibold">
                      {isMarathi ? 'कारण (Why)' : 'Why'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {VOUCHER_TRAPS.map((trap, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td
                        lang={isMarathi ? 'mr' : 'en'}
                        className="py-2.5 px-3.5 font-semibold text-[#0A2242] border-r border-slate-200"
                      >
                        {isMarathi ? trap.scenarioMr : trap.scenarioEn}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs text-rose-700 bg-rose-50/40 border-r border-slate-200">
                        ✕ {trap.wrongChoice}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs font-bold text-emerald-800 bg-emerald-50/50 border-r border-slate-200">
                        ✓ {trap.correctChoice}
                      </td>
                      <td lang={isMarathi ? 'mr' : 'en'} className="py-2.5 px-3.5 text-slate-700">
                        {isMarathi ? trap.whyMr : trap.whyEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
    ];
  }, [isMarathi, t]);

  return (
    <SlideDeckViewer
      deckId={deckId}
      sessionNumber={sessionNumber}
      subItemCode={subItemCode}
      subItemTitle={subItemTitle}
      deckTopicTitle={topicTitle}
      slides={slides}
      selectedLanguage={selectedLanguage}
      onSelectLanguage={onSelectLanguage}
      slideshowTrigger={slideshowTrigger}
    />
  );
}
