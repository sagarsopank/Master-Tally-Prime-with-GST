import { useMemo } from 'react';
import {
  AlertCircle,
  Banknote,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  Coins,
  CreditCard,
  Layers,
  Percent,
  Receipt,
  Scale,
  ShoppingBag,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import accountingIllustration from '../../assets/images/accounting_ledger_illustration.png';
import {
  SESSION_01_DECK_EN,
  SESSION_01_DECK_MR,
  type StageDetail,
} from '../../data/sessionOneNotesData';
import type { FontScaleKey } from '../../utils/viewerState';
import {
  SLIDE_TYPE_SCALES,
  SlideDeckViewer,
  type PresentationSlide,
  type SlideTypographyScale,
} from './SlideDeckViewer';

interface SessionOneNotesDeckProps {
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

const STAGE_CIRCLE_COLORS = [
  'bg-[#0057FF] text-white', // 01 Cobalt
  'bg-[#086D67] text-white', // 02 Deep Teal/Mint
  'bg-[#DC6814] text-white', // 03 Burnt Apricot
  'bg-[#0A2242] text-white', // 04 Deep Navy
];

function StageCard({
  stage,
  t,
  accent,
}: {
  stage: StageDetail;
  t: SlideTypographyScale;
  accent?: 'cobalt' | 'teal';
}) {
  const isCobalt = accent === 'cobalt';
  return (
    <div
      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 bg-white/85 ${
        isCobalt ? 'border-[#C5DCFF]' : 'border-[#CBE5D4]'
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
            {stage.heading}
          </h4>
          <span
            className={`font-mono tabular-nums text-[11px] font-bold px-2 py-0.5 rounded-md ${
              isCobalt
                ? 'bg-[#EBF3FF] text-[#0057FF]'
                : 'bg-[#E1F4E9] text-[#086D67]'
            }`}
          >
            Stage {stage.code}
          </span>
        </div>

        <p className={`text-[#0A2242]/90 font-medium ${t.cardBody}`}>{stage.definition}</p>

        <div className="pt-2 border-t border-[#EAE0D5]">
          <p
            className={`font-display font-semibold ${
              isCobalt ? 'text-[#0057FF]' : 'text-[#086D67]'
            } ${t.small}`}
          >
            {stage.whyTitle}
          </p>
          <ul
            className={`mt-1.5 space-y-1 list-disc pl-4 text-slate-700 ${
              isCobalt ? 'marker:text-[#0057FF]' : 'marker:text-[#086D67]'
            } ${t.small}`}
          >
            {stage.whyImportant.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg bg-[#FFF8F0]/90 border border-[#EAE0D5] px-3 py-2.5">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {stage.examplesTitle}
        </p>
        <ol className={`mt-1 space-y-0.5 list-decimal pl-4 text-[#0A2242] font-medium ${t.small}`}>
          {stage.examples.map((ex) => (
            <li key={ex}>{ex}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function SessionOneNotesDeck({
  deckId,
  sessionNumber,
  subItemCode,
  subItemTitle,
  topicTitle,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger,
}: SessionOneNotesDeckProps) {
  const isMarathi = selectedLanguage === 'mr';
  const data = isMarathi ? SESSION_01_DECK_MR : SESSION_01_DECK_EN;
  const t = SLIDE_TYPE_SCALES[fontScale];

  const slides: PresentationSlide[] = useMemo(() => {
    const revPart1 = data.section6.terms.slice(0, 12);
    const revPart2 = data.section6.terms.slice(12);
    const cleanCoverTitle = data.section1.heading.replace(/^\d+\.\s*/, '');

    return [
      /* ================= SLIDE 1: WHAT IS ACCOUNTING? & FOUR STAGES (MOCKUP HERO SLIDE) ================= */
      {
        id: 's1-overview-stages',
        title: '1. What is Accounting? & Four Stages',
        content: (
          <div className="space-y-5 sm:space-y-6">
            {/* Upper Row: Editorial Title + Definition on Left, Ledger Illustration on Right */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
              <div className="md:col-span-7 space-y-2.5 sm:space-y-3">
                <p className="font-display text-[11px] sm:text-xs font-bold tracking-[0.1em] uppercase text-[#0057FF] flex items-center gap-2">
                  <span>{sessionNumber.toUpperCase()}</span>
                  <span aria-hidden="true" className="text-[#0057FF]/60">
                    /
                  </span>
                  <span>FOUNDATION MODULE</span>
                </p>

                <h2
                  className={`font-serif font-bold tracking-tight text-[#0A2242] leading-[1.08] [text-wrap:balance] ${t.coverTitle}`}
                >
                  {cleanCoverTitle}
                </h2>

                <p className={`text-[#0A2242]/90 max-w-xl ${t.body}`}>
                  {data.section1.definition}
                </p>
              </div>

              <div className="md:col-span-5 flex items-center justify-center md:justify-end">
                <img
                  src={accountingIllustration}
                  alt="Open blue accounting ledger book, mint calculator, and gold coins"
                  className="w-full max-w-[270px] sm:max-w-[330px] h-auto object-contain select-none"
                />
              </div>
            </div>

            {/* Lower Row: The Four Stages of Accounting (Connected Numbered Circles on Desktop, Stacked on Mobile) */}
            <div className="pt-1">
              <h3 className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#0A2242] mb-4">
                {data.section1.stagesHeading}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-3">
                {data.section1.stages.map((st, idx) => {
                  const circleStyle =
                    STAGE_CIRCLE_COLORS[idx] ?? 'bg-[#0A2242] text-white';
                  const hasNext = idx < data.section1.stages.length - 1;

                  return (
                    <div
                      key={st.num}
                      className="flex md:flex-col items-start gap-3.5 md:gap-2.5"
                    >
                      {/* Circle + Horizontal Connector Arrow (Desktop) */}
                      <div className="flex items-center md:w-full shrink-0">
                        <span
                          className={`inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full font-serif font-bold text-base sm:text-lg tabular-nums shadow-xs shrink-0 ${circleStyle}`}
                        >
                          {st.num}
                        </span>

                        {hasNext && (
                          <div
                            aria-hidden="true"
                            className="hidden md:flex items-center flex-1 pl-2.5 pr-1 text-[#0A2242]"
                          >
                            <span className="h-[1.5px] flex-1 bg-[#0A2242]/75" />
                            <svg
                              viewBox="0 0 12 12"
                              className="w-3 h-3 -ml-1 shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 2l5 4-5 4" />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Stage Title & Caption */}
                      <div className="min-w-0 pt-0.5 md:pt-0 md:pr-2">
                        <p className={`font-display font-bold text-[#0A2242] leading-snug ${t.cardTitle}`}>
                          {st.name}
                        </p>
                        <p className={`mt-0.5 text-[#0A2242]/75 leading-snug ${t.small}`}>
                          {st.tool}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 2: 1.1 RECORDING & 1.2 CLASSIFICATION ================= */
      {
        id: 's1-recording-classification',
        title: '1.1 Recording & 1.2 Classification',
        content: (
          <div className="space-y-3.5">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.09em] uppercase text-[#0057FF]">
                {sessionNumber} / Accounting Cycle
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                Stages 1 &amp; 2: Recording and Classification
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <StageCard stage={data.section1.recording} t={t} accent="cobalt" />
              <StageCard stage={data.section1.classification} t={t} accent="teal" />
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 3: 1.3 SUMMARIZATION & 1.4 REPORTING ================= */
      {
        id: 's1-summarization-reporting',
        title: '1.3 Summarization & 1.4 Reporting',
        content: (
          <div className="space-y-3.5">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.09em] uppercase text-[#0057FF]">
                {sessionNumber} / Accounting Cycle
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                Stages 3 &amp; 4: Summarization and Reporting
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <StageCard stage={data.section1.summarization} t={t} accent="teal" />
              <StageCard stage={data.section1.reporting} t={t} accent="cobalt" />
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 4: 2.1 FINANCIAL TRANSACTION & 2.2 CASH VS. CREDIT ================= */
      {
        id: 's1-transactions-cash-credit',
        title: '2.1 Financial Transaction & 2.2 Cash vs. Credit',
        content: (
          <div className="space-y-4">
            <div className="rounded-xl bg-white/85 border border-[#E5DDD2] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                  {data.section2.financialTransaction.heading}
                </h3>
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#0057FF]">
                  {data.section2.heading}
                </span>
              </div>
              <p className={`mt-1.5 text-[#0A2242]/90 ${t.body}`}>
                {data.section2.financialTransaction.definition}
              </p>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {data.section2.financialTransaction.examples.map((ex) => (
                  <div
                    key={ex}
                    className={`rounded-lg border border-[#EAE0D5] bg-[#FFF8F0]/80 px-3 py-2 text-[#0A2242] font-medium ${t.small}`}
                  >
                    {ex}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`font-serif font-bold text-[#0A2242] mb-2.5 ${t.cardTitle}`}>
                {data.section2.cashVsCredit.heading}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                <div className="rounded-xl border border-[#BFE6CC] bg-white/85 p-4 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center gap-2 text-[#086D67]">
                      <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <h5 className={`font-display font-bold text-[#0A2242] ${t.cardTitle}`}>
                        {data.section2.cashVsCredit.cashTitle}
                      </h5>
                    </div>
                    <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                      {data.section2.cashVsCredit.cashDesc}
                    </p>
                  </div>
                  <p className={`pt-2 border-t border-[#D8ECE0] font-medium text-[#0A2242] ${t.small}`}>
                    Example: {data.section2.cashVsCredit.cashExample}
                  </p>
                </div>

                <div className="rounded-xl border border-[#C5DCFF] bg-white/85 p-4 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center gap-2 text-[#0057FF]">
                      <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <h5 className={`font-display font-bold text-[#0A2242] ${t.cardTitle}`}>
                        {data.section2.cashVsCredit.creditTitle}
                      </h5>
                    </div>
                    <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                      {data.section2.cashVsCredit.creditDesc}
                    </p>
                  </div>
                  <p className={`pt-2 border-t border-[#DCE9FF] font-medium text-[#0A2242] ${t.small}`}>
                    Example: {data.section2.cashVsCredit.creditExample}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 5: 2.3 GOODS (INVENTORY) & GOODS VS. ASSETS ================= */
      {
        id: 's1-goods-inventory',
        title: '2.3 Goods (Inventory) & Goods vs. Assets',
        content: (
          <div className="space-y-3.5">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section2.goods.heading}
              </h3>
              <p className={`mt-1 text-slate-700 ${t.cardBody}`}>{data.section2.goods.definition}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {data.section2.goods.types.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3 flex flex-col justify-between gap-1.5"
                >
                  <div>
                    <h4 className={`font-display font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {item.name}
                    </h4>
                    <p className={`mt-1 text-slate-700 ${t.small}`}>{item.desc}</p>
                  </div>
                  {item.example && (
                    <p className={`pt-1.5 border-t border-[#EAE0D5] text-[#0057FF] font-medium ${t.small}`}>
                      {item.example}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              <div className="lg:col-span-8 overflow-x-auto rounded-xl border border-[#E5DDD2] bg-white/90">
                <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                  <thead>
                    <tr className="bg-[#0A2242] text-white text-xs font-semibold">
                      <th className="py-2 px-3">{data.section2.goods.distinctionHeading}</th>
                      <th className="py-2 px-3">Classification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE0D5]">
                    {data.section2.goods.distinctionTable.map((row) => (
                      <tr key={row.transaction}>
                        <td className="py-2 px-3 text-[#0A2242]">{row.transaction}</td>
                        <td className="py-2 px-3 font-semibold text-[#0057FF] whitespace-nowrap">
                          {row.classification}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-[#EBF3FF]/85 border border-[#C5DCFF] p-3.5 flex flex-col justify-center">
                <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0057FF]">
                  Important Point
                </p>
                <p className={`mt-1 text-[#0A2242] font-medium ${t.small}`}>
                  {data.section2.goods.importantPoint}
                </p>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 6: 2.4 PURCHASE VS. SALES & 2.5 TURNOVER ================= */
      {
        id: 's1-purchase-sales-turnover',
        title: '2.4 Purchase vs. Sales & 2.5 Turnover',
        content: (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5">
                <div className="flex items-center gap-2 text-[#0057FF]">
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section2.purchaseVsSales.purchaseTitle}
                  </h4>
                </div>
                <p className={`mt-1 text-slate-700 ${t.cardBody}`}>
                  {data.section2.purchaseVsSales.purchaseDesc}
                </p>
                <p className={`mt-1.5 pt-1.5 border-t border-[#EAE0D5] font-medium text-[#0A2242] ${t.small}`}>
                  Example: {data.section2.purchaseVsSales.purchaseExample}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5">
                <div className="flex items-center gap-2 text-[#086D67]">
                  <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section2.purchaseVsSales.salesTitle}
                  </h4>
                </div>
                <p className={`mt-1 text-slate-700 ${t.cardBody}`}>
                  {data.section2.purchaseVsSales.salesDesc}
                </p>
                <p className={`mt-1.5 pt-1.5 border-t border-[#EAE0D5] font-medium text-[#0A2242] ${t.small}`}>
                  Example: {data.section2.purchaseVsSales.salesExample}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C5DCFF] bg-white/90 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section2.turnover.heading}
                  </h3>
                  <p className={`text-slate-700 ${t.small}`}>{data.section2.turnover.definition}</p>
                </div>
                <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#0057FF] bg-[#EBF3FF] border border-[#C5DCFF] rounded-lg px-2.5 py-1">
                  {data.section2.turnover.formula}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {data.section2.turnover.exampleRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`rounded-lg border px-3 py-2 ${
                      idx === 2
                        ? 'bg-[#EBF3FF]/70 border-[#0057FF]/40'
                        : 'bg-[#FFF8F0]/70 border-[#EAE0D5]'
                    }`}
                  >
                    <p className={`text-slate-500 font-medium ${t.small}`}>{row.label}</p>
                    <p
                      className={`mt-0.5 font-mono tabular-nums font-bold ${t.statValue} ${
                        idx === 2 ? 'text-[#0057FF]' : 'text-[#0A2242]'
                      }`}
                    >
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-slate-700">
                <AlertCircle className="w-4 h-4 text-[#DC6814] shrink-0 mt-0.5" aria-hidden="true" />
                <p className={t.small}>
                  <strong className="font-semibold text-[#0A2242]">Important Point: </strong>
                  {data.section2.turnover.importantPoint} {data.section2.turnover.importantNote}
                </p>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 7: 3.1 DIRECT VS. INDIRECT EXPENSES ================= */
      {
        id: 's1-direct-indirect-expenses',
        title: '3.1 Direct vs. Indirect Expenses',
        content: (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#E5DDD2] pb-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section3.expenses.heading}
              </h3>
              <div className="flex flex-wrap gap-3 text-[11.5px]">
                {data.section3.profitDistinctions.map((item) => (
                  <span key={item.term} className="text-slate-700">
                    <strong className="text-[#0057FF]">{item.term}:</strong> {item.desc}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
              <div className="rounded-xl border border-[#C5DCFF] bg-white/85 p-3.5 flex flex-col justify-between gap-2">
                <div>
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section3.expenses.directTitle}
                  </h4>
                  <p className={`mt-0.5 text-slate-700 ${t.small}`}>
                    {data.section3.expenses.directDesc} {data.section3.expenses.directSubNote}
                  </p>
                </div>
                <ol className={`list-decimal pl-4 space-y-0.5 text-[#0A2242] ${t.small}`}>
                  {data.section3.expenses.directExamples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-[#F5CDA7] bg-white/85 p-3.5 flex flex-col justify-between gap-2">
                <div>
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section3.expenses.indirectTitle}
                  </h4>
                  <p className={`mt-0.5 text-slate-700 ${t.small}`}>
                    {data.section3.expenses.indirectDesc}
                  </p>
                </div>
                <ol className={`list-decimal pl-4 space-y-0.5 text-[#0A2242] ${t.small}`}>
                  {data.section3.expenses.indirectExamples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-xl bg-white/90 border border-[#E5DDD2] px-4 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <p className={t.small}>
                <strong className="font-display font-bold text-[#0057FF]">Direct: </strong>
                <span className="text-slate-700">{data.section3.expenses.memoryDirect}</span>
              </p>
              <p className={t.small}>
                <strong className="font-display font-bold text-[#DC6814]">Indirect: </strong>
                <span className="text-slate-700">{data.section3.expenses.memoryIndirect}</span>
              </p>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 8: 3.2 DIRECT VS. INDIRECT INCOME ================= */
      {
        id: 's1-direct-indirect-income',
        title: '3.2 Direct Income vs. Indirect Income',
        content: (
          <div className="space-y-3.5">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#0057FF]">
                {data.section3.heading}
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section3.incomes.heading}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
              <div className="rounded-xl border border-[#BFE6CC] bg-white/85 p-4 flex flex-col justify-between gap-3">
                <div>
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section3.incomes.directTitle}
                  </h4>
                  <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                    {data.section3.incomes.directDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FFF8F0]/80 border border-[#D8ECE0] p-3">
                  <p className="font-display text-xs font-bold text-[#086D67]">Examples</p>
                  <ul className={`mt-1 space-y-1 list-disc pl-4 text-[#0A2242] marker:text-[#086D67] ${t.cardBody}`}>
                    {data.section3.incomes.directExamples.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-[#C5DCFF] bg-white/85 p-4 flex flex-col justify-between gap-3">
                <div>
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section3.incomes.indirectTitle}
                  </h4>
                  <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                    {data.section3.incomes.indirectDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FFF8F0]/80 border border-[#DCE9FF] p-3">
                  <p className="font-display text-xs font-bold text-[#0057FF]">Examples</p>
                  <ol className={`mt-1 space-y-0.5 list-decimal pl-4 text-[#0A2242] ${t.cardBody}`}>
                    {data.section3.incomes.indirectExamples.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 9: 3.3 REVENUE VS. INCOME ================= */
      {
        id: 's1-revenue-vs-income',
        title: '3.3 Revenue vs. Income',
        content: (
          <div className="space-y-4 sm:space-y-5">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#0057FF]">
                {data.section3.heading}
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section3.revenueVsIncome.heading}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <div className="rounded-xl border border-[#C5DCFF] bg-white/85 p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[#0057FF]">
                    <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section3.revenueVsIncome.revenueTitle}
                    </h4>
                  </div>
                  <p className={`mt-2 text-slate-700 ${t.body}`}>
                    {data.section3.revenueVsIncome.revenueDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FFF8F0]/90 border border-[#EAE0D5] px-3.5 py-2.5">
                  <p className={`font-medium text-[#0A2242] ${t.cardBody}`}>
                    Example: {data.section3.revenueVsIncome.revenueExample}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#BFE6CC] bg-white/85 p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[#086D67]">
                    <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section3.revenueVsIncome.incomeTitle}
                    </h4>
                  </div>
                  <p className={`mt-2 text-slate-700 ${t.body}`}>
                    {data.section3.revenueVsIncome.incomeDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#E4F6EC]/70 border border-[#BFE6CC] px-3.5 py-2.5">
                  <p className="font-display text-xs font-bold text-[#086D67]">
                    {data.section3.revenueVsIncome.formulaLabel}
                  </p>
                  <p className={`mt-1 font-mono tabular-nums font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section3.revenueVsIncome.formula}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 10: 4.1 DISCOUNTS (TRADE VS. CASH) ================= */
      {
        id: 's1-discounts',
        title: '4.1 Discounts: Trade vs. Cash Discount',
        content: (
          <div className="space-y-3">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section4.discounts.heading}
              </h3>
              <p className={`text-slate-600 ${t.small}`}>{data.section4.intro}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
              {/* Trade Discount */}
              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-2 text-[#0057FF]">
                    <Percent className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section4.discounts.tradeTitle}
                    </h4>
                  </div>
                  <p className={`mt-1 text-slate-700 ${t.small}`}>
                    {data.section4.discounts.tradeDesc} {data.section4.discounts.tradeSubDesc}
                  </p>
                  <div className="mt-2 rounded-lg bg-[#FFF8F0]/75 border border-[#EAE0D5] divide-y divide-[#EAE0D5]">
                    {data.section4.discounts.tradeCalc.map((row, idx) => (
                      <div
                        key={row.label}
                        className={`px-3 py-1 flex items-center justify-between ${t.small} ${
                          idx === 2 ? 'font-bold text-[#0057FF] bg-[#EBF3FF]/75' : 'text-slate-700'
                        }`}
                      >
                        <span>{row.label}</span>
                        <span className="font-mono tabular-nums">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className={`rounded-lg bg-[#EBF3FF]/85 border border-[#C5DCFF] px-2.5 py-1.5 text-[#0A2242] ${t.small}`}>
                  <strong className="text-[#0057FF]">Important: </strong>
                  {data.section4.discounts.tradeImportant}
                </p>
              </div>

              {/* Cash Discount */}
              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-2 text-[#086D67]">
                    <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section4.discounts.cashTitle}
                    </h4>
                  </div>
                  <p className={`mt-1 text-slate-700 ${t.small}`}>
                    {data.section4.discounts.cashDesc}
                  </p>
                  <div className="mt-2 rounded-lg bg-[#FFF8F0]/75 border border-[#EAE0D5] divide-y divide-[#EAE0D5]">
                    {data.section4.discounts.cashCalc.map((row, idx) => (
                      <div
                        key={row.label}
                        className={`px-3 py-1 flex items-center justify-between ${t.small} ${
                          idx === 2 ? 'font-bold text-[#086D67] bg-[#E4F6EC]/75' : 'text-slate-700'
                        }`}
                      >
                        <span>{row.label}</span>
                        <span className="font-mono tabular-nums">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[#EAE0D5] bg-white">
                  <table className={`w-full text-left border-collapse ${t.small}`}>
                    <thead>
                      <tr className="bg-[#0A2242] text-white text-[11px] font-semibold">
                        <th className="py-1 px-2.5">Type</th>
                        <th className="py-1 px-2.5">Meaning</th>
                        <th className="py-1 px-2.5">Treatment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE0D5]">
                      {data.section4.discounts.treatmentTable.map((row) => (
                        <tr key={row.type}>
                          <td className="py-1 px-2.5 font-semibold text-[#0A2242] whitespace-nowrap">
                            {row.type}
                          </td>
                          <td className="py-1 px-2.5 text-slate-700">{row.meaning}</td>
                          <td className="py-1 px-2.5 font-semibold text-[#0057FF] whitespace-nowrap">
                            {row.treatment}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 11: 4.2 INTEREST & 4.3 COMMISSION ================= */
      {
        id: 's1-interest-commission',
        title: '4.2 Interest & 4.3 Commission',
        content: (
          <div className="space-y-3.5">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#0057FF]">
                {data.section4.heading}
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                4.2 Interest &amp; 4.3 Commission
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-4 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[#DC6814]">
                    <Coins className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section4.interest.heading}
                    </h4>
                  </div>
                  <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                    {data.section4.interest.definition}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FFF8F0]/90 border border-[#EAE0D5] p-3">
                  <p className="font-display text-xs font-semibold text-slate-500">Examples</p>
                  <ol className={`mt-1 space-y-1 list-decimal pl-4 text-[#0A2242] font-medium ${t.cardBody}`}>
                    {data.section4.interest.examples.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="rounded-xl border border-[#C5DCFF] bg-white/85 p-4 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-2 text-[#0057FF]">
                    <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                      {data.section4.commission.heading}
                    </h4>
                  </div>
                  <p className={`mt-1.5 text-slate-700 ${t.cardBody}`}>
                    {data.section4.commission.definition} {data.section4.commission.subNote}
                  </p>
                </div>

                <div className="rounded-lg bg-[#FFF8F0]/80 border border-[#DCE9FF] divide-y divide-[#EAE0D5]">
                  {data.section4.commission.exampleRows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`px-3 py-1.5 flex items-center justify-between ${t.small} ${
                        idx === 2 ? 'font-bold text-[#0057FF] bg-[#EBF3FF]/75' : 'text-slate-700'
                      }`}
                    >
                      <span>{row.label}</span>
                      <span className="font-mono tabular-nums">{row.value}</span>
                    </div>
                  ))}
                </div>

                <p className={`text-slate-700 ${t.small}`}>{data.section4.commission.footerNote}</p>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 12: 5.1 SUPPLIER, 5.2 CUSTOMER & 5.3 SERVICE ================= */
      {
        id: 's1-stakeholders-service',
        title: '5.1 Supplier, 5.2 Customer & 5.3 Service',
        content: (
          <div className="space-y-3">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section5.heading}
              </h3>
              <p className={`text-slate-600 ${t.small}`}>{data.section5.intro}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5">
                <div className="flex items-center gap-2 text-[#0057FF]">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section5.supplier.heading}
                  </h4>
                </div>
                <p className={`mt-1 text-slate-700 ${t.small}`}>
                  {data.section5.supplier.definition}
                </p>
                <p className={`mt-1.5 pt-1.5 border-t border-[#EAE0D5] text-[#0A2242] font-medium ${t.small}`}>
                  Example: {data.section5.supplier.example}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DDD2] bg-white/85 p-3.5">
                <div className="flex items-center gap-2 text-[#086D67]">
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                    {data.section5.customer.heading}
                  </h4>
                </div>
                <p className={`mt-1 text-slate-700 ${t.small}`}>
                  {data.section5.customer.definition}
                </p>
                <p className={`mt-1.5 pt-1.5 border-t border-[#EAE0D5] text-[#0A2242] font-medium ${t.small}`}>
                  Example: {data.section5.customer.example}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C5DCFF] bg-white/90 p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-[#0057FF]">
                <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                  {data.section5.service.heading}
                </h4>
              </div>
              <p className={`text-slate-700 ${t.small}`}>
                {data.section5.service.definition} {data.section5.service.subNote}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {data.section5.service.examples.map((ex, idx) => (
                  <span
                    key={ex}
                    className={`rounded-md bg-[#FFF8F0] border border-[#DCE9FF] px-2.5 py-0.5 font-medium text-[#0A2242] ${t.small}`}
                  >
                    {idx + 1}. {ex}
                  </span>
                ))}
              </div>
              <p className={`text-[#0057FF] font-medium ${t.small}`}>
                <strong>Important Point: </strong>
                {data.section5.service.importantPoint}
              </p>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 13: 5.4 ACCOUNTS RECEIVABLE VS. PAYABLE ================= */
      {
        id: 's1-ar-ap',
        title: '5.4 Accounts Receivable vs. Accounts Payable',
        content: (
          <div className="space-y-4">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#0057FF]">
                {data.section5.heading}
              </p>
              <h3 className={`mt-0.5 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.section5.arAp.heading}
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#E5DDD2] bg-white/95">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#0A2242] text-white text-xs font-semibold">
                    <th className="py-2.5 px-4">Term</th>
                    <th className="py-2.5 px-4">Meaning</th>
                    <th className="py-2.5 px-4">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D5]">
                  {data.section5.arAp.rows.map((row) => (
                    <tr key={row.term}>
                      <td className="py-3 px-4 font-bold text-[#0057FF] whitespace-nowrap">
                        {row.term}
                      </td>
                      <td className="py-3 px-4 text-[#0A2242]">{row.meaning}</td>
                      <td className="py-3 px-4 font-medium text-[#0A2242]">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-[#BFE6CC] bg-white/85 p-4">
                <p className="font-display text-xs font-bold uppercase tracking-wide text-[#086D67]">
                  Money Coming In (Asset / Debtor)
                </p>
                <p className={`mt-1 font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                  {data.section5.arAp.rows[0].term}
                </p>
                <p className={`mt-1 text-slate-700 ${t.cardBody}`}>
                  {data.section5.arAp.rows[0].example}
                </p>
              </div>
              <div className="rounded-xl border border-[#F5CDA7] bg-white/85 p-4">
                <p className="font-display text-xs font-bold uppercase tracking-wide text-[#DC6814]">
                  Money Going Out (Liability / Creditor)
                </p>
                <p className={`mt-1 font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                  {data.section5.arAp.rows[1].term}
                </p>
                <p className={`mt-1 text-slate-700 ${t.cardBody}`}>
                  {data.section5.arAp.rows[1].example}
                </p>
              </div>
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 14: 6. QUICK REVISION PART 1 (TERMS 1–12) ================= */
      {
        id: 's1-revision-part-1',
        title: '6. Quick Revision: 20/80 Concepts (1/2)',
        content: (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0057FF] shrink-0" aria-hidden="true" />
                <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                  {data.section6.heading} (Part 1 of 2)
                </h3>
              </div>
              <span className={`text-slate-600 ${t.small}`}>{data.section6.intro}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {revPart1.map((item, idx) => (
                <div
                  key={item.term}
                  className="rounded-lg border border-[#E5DDD2] bg-white/85 px-3 py-2 flex items-baseline gap-2.5"
                >
                  <span className="font-mono tabular-nums text-[11px] font-bold text-[#0057FF] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className={`min-w-0 ${t.small}`}>
                    <strong className="font-semibold text-[#0A2242]">{item.term}: </strong>
                    <span className="text-slate-700">{item.meaning}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },

      /* ================= SLIDE 15: 6. QUICK REVISION PART 2 (TERMS 13–23) ================= */
      {
        id: 's1-revision-part-2',
        title: '6. Quick Revision: 20/80 Concepts (2/2)',
        content: (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#086D67] shrink-0" aria-hidden="true" />
                <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                  {data.section6.heading} (Part 2 of 2)
                </h3>
              </div>
              <span className="font-mono tabular-nums text-xs font-bold text-[#086D67]">
                Terms 13 – 23
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {revPart2.map((item, idx) => (
                <div
                  key={item.term}
                  className="rounded-lg border border-[#E5DDD2] bg-white/85 px-3 py-2 flex items-baseline gap-2.5"
                >
                  <span className="font-mono tabular-nums text-[11px] font-bold text-[#086D67] shrink-0">
                    {String(idx + 13).padStart(2, '0')}
                  </span>
                  <div className={`min-w-0 ${t.small}`}>
                    <strong className="font-semibold text-[#0A2242]">{item.term}: </strong>
                    <span className="text-slate-700">{item.meaning}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ];
  }, [data, sessionNumber, t]);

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
