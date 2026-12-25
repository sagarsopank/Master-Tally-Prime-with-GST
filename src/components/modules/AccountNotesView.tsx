import { useMemo } from 'react';
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Handshake,
  Landmark,
  Lightbulb,
  Minus,
  Plus,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ACCOUNT_NOTES_DATA } from '../../data/curriculumData';
import { ACCOUNT_NOTES_MR } from '../../data/marathiNotesData';
import type { FontScaleKey } from '../../utils/viewerState';
import {
  SLIDE_TYPE_SCALES,
  SlideDeckViewer,
  type PresentationSlide,
} from './SlideDeckViewer';

interface AccountNotesViewProps {
  deckId: string;
  sessionNumber: string;
  subItemCode: string;
  subItemTitle: string;
  fontScale: FontScaleKey;
  selectedLanguage: string;
  onSelectLanguage?: (code: string) => void;
  slideshowTrigger?: number;
}

const CATEGORY_ICONS = [Users, Landmark, Building2, TrendingDown, TrendingUp];
const RULE_ICONS = [Plus, Minus, Handshake];

export function AccountNotesView({
  deckId,
  sessionNumber,
  subItemCode,
  subItemTitle,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger,
}: AccountNotesViewProps) {
  const isMarathi = selectedLanguage === 'mr';
  const data = isMarathi ? ACCOUNT_NOTES_MR : ACCOUNT_NOTES_DATA;
  const t = SLIDE_TYPE_SCALES[fontScale];

  // Strip leading emoji from goldenRuleNote cleanly while preserving Devanagari characters
  const cleanGoldenNote = data.goldenRuleNote.replace(/^[^\w\u0900-\u097F]+/, '').trim();

  const slides: PresentationSlide[] = useMemo(() => {
    const firstTwoExamples = data.examples.slice(0, 2);
    const thirdExample = data.examples[2];

    return [
      /* Slide 1: Cover, Core Definition & Key Formula */
      {
        id: 's2-cover',
        title: 'Definition & Core Formula',
        content: (
          <div className="space-y-4 sm:space-y-5">
            <div className="border-b border-[#E5DDD2] pb-4">
              <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] text-[#0057FF]">
                {sessionNumber.toUpperCase()} / FOUNDATION MODULE
              </p>
              <h3
                className={`mt-1.5 font-serif font-bold tracking-tight text-[#0A2242] [text-wrap:balance] leading-tight ${t.coverTitle}`}
              >
                {data.title}
              </h3>
              <p className={`mt-1.5 text-[#0A2242]/75 font-medium ${t.subtitle}`}>
                {data.subtitle}
              </p>
            </div>

            <div className="rounded-xl bg-white/85 border border-[#E5DDD2] p-4 sm:p-5">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0057FF]">
                Core Definition
              </p>
              <p className={`mt-2 text-[#0A2242] ${t.body}`}>{data.definition}</p>
            </div>

            <div className="rounded-xl bg-[#EBF3FF]/85 border border-[#C5DCFF] px-5 py-4">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0057FF]">
                Key Formula
              </p>
              <p className={`mt-1.5 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                {data.formula}
              </p>
            </div>
          </div>
        ),
      },

      /* Slide 2: What Every Account Tracks (Inflow vs Outflow) */
      {
        id: 's2-tracks',
        title: '1. What Every Account Tracks',
        content: (
          <div className="space-y-5">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                1. What Every Account Tracks
              </h3>
              <p className={`mt-1 text-slate-500 ${t.cardBody}`}>
                Inflow vs. Outflow tracking inside every Tally Prime ledger
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {data.itShows.map((item, idx) => {
                const isInflow = idx === 0;
                const Icon = isInflow ? ArrowDownLeft : ArrowUpRight;
                return (
                  <div
                    key={item.label}
                    className={`rounded-lg border p-5 sm:p-6 flex flex-col justify-between gap-3 ${
                      isInflow
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-sky-50/40 border-sky-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-md shrink-0 border bg-white ${
                          isInflow
                            ? 'border-emerald-200 text-[#059669]'
                            : 'border-sky-200 text-[#0B63CE]'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            isInflow ? 'text-[#059669]' : 'text-[#0B63CE]'
                          }`}
                        >
                          {isInflow ? 'Direction 01 · Inflow' : 'Direction 02 · Outflow'}
                        </p>
                        <h4 className={`font-serif font-bold text-[#0A2242] ${t.cardTitle}`}>
                          {item.label}
                        </h4>
                      </div>
                    </div>
                    <p className={`text-slate-700 ${t.body}`}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ),
      },

      /* Slide 3: Why Create Separate Accounts? (5 Categories) */
      {
        id: 's2-five-categories',
        title: '2. Why Businesses Create Separate Accounts',
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                2. Why Do Businesses Create Separate Accounts?
              </h3>
              <p className={`mt-1 text-slate-600 ${t.cardBody}`}>
                {data.whyCreateAccounts.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {data.whyCreateAccounts.categories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[idx] ?? Building2;
                return (
                  <div
                    key={cat.name}
                    className={`rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 flex items-start gap-3 ${
                      idx === 4 ? 'sm:col-span-2 lg:col-span-2 bg-white' : ''
                    }`}
                  >
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded bg-white border border-slate-200 text-[#0B63CE] shrink-0"
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                        {idx + 1}. {cat.name}
                      </h4>
                      <p className={`mt-1 text-slate-600 ${t.cardBody}`}>{cat.items}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ),
      },

      /* Slide 4: The Problem Without Separate Accounts */
      {
        id: 's2-problem',
        title: 'The Problem Without Separate Accounts',
        content: (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-amber-50 border border-amber-200 text-amber-700 shrink-0 mt-0.5">
                <AlertCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-amber-700">Why Mixing Records Fails</p>
                <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                  {data.whyCreateAccounts.theProblemWithoutAccounts}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {data.whyCreateAccounts.questionsWeCannotAnswer.map((q, idx) => (
                <div
                  key={q}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-4 py-3 flex items-center gap-3"
                >
                  <span className="font-mono tabular-nums text-xs font-bold text-[#0B63CE] shrink-0">
                    Q{idx + 1}
                  </span>
                  <p className={`text-slate-800 ${t.body}`}>{q}</p>
                </div>
              ))}
            </div>

            <div className="rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-5 py-3.5">
              <p className={`font-display font-semibold text-[#0B4EA2] ${t.body}`}>
                {data.whyCreateAccounts.conclusion}
              </p>
            </div>
          </div>
        ),
      },

      /* Slide 5: Worked Business Examples (1 & 2) */
      {
        id: 's2-examples-1-2',
        title: '3. Worked Examples (Part 1)',
        content: (
          <div className="space-y-3.5">
            <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
              3. Worked Business Examples (Part 1)
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
              {firstTwoExamples.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-md border border-slate-200 bg-white overflow-hidden flex flex-col"
                >
                  <div className="bg-[#F8FAFC] border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2">
                    <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                      {ex.title}
                    </h4>
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-[#0B63CE] whitespace-nowrap">
                      {ex.involvedCount} Accounts
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <p className={`font-medium text-slate-800 ${t.cardBody}`}>
                      {ex.transaction}
                    </p>
                    <div className="divide-y divide-slate-200/80 border-t border-slate-200 pt-1">
                      {ex.accounts.map((acc) => (
                        <div key={acc.name} className="py-2">
                          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                            <span className={`font-semibold text-slate-900 ${t.cardBody}`}>
                              {acc.name}
                            </span>
                            <span className={`font-medium text-[#0B63CE] ${t.small}`}>
                              {acc.type}
                            </span>
                          </div>
                          <p className={`mt-0.5 text-slate-600 ${t.small}`}>{acc.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },

      /* Slide 6: Worked Example 3 + Super-Short Memory Rules */
      {
        id: 's2-example-3-rules',
        title: 'Worked Example 3 & Memory Rules',
        content: (
          <div className="space-y-4">
            {thirdExample && (
              <div className="rounded-md border border-slate-200 bg-white overflow-hidden">
                <div className="bg-[#F8FAFC] border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2">
                  <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                    {thirdExample.title}
                  </h4>
                  <span className="font-mono tabular-nums text-[11px] font-semibold text-[#0B63CE]">
                    {thirdExample.involvedCount} Accounts Involved
                  </span>
                </div>
                <div className="p-4">
                  <p className={`font-medium text-slate-800 ${t.cardBody}`}>
                    {thirdExample.transaction}
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {thirdExample.accounts.map((acc) => (
                      <div
                        key={acc.name}
                        className="rounded border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`font-semibold text-slate-900 ${t.cardBody}`}>
                            {acc.name}
                          </span>
                          <span className={`font-medium text-[#0B63CE] ${t.small}`}>
                            {acc.type}
                          </span>
                        </div>
                        <p className={`mt-1 text-slate-600 ${t.small}`}>{acc.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight mb-2.5 ${t.cardTitle}`}>
                4. Super-Short Memory Rules
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.superShortUnderstanding.map((item, idx) => {
                  const Icon = RULE_ICONS[idx] ?? Plus;
                  return (
                    <div
                      key={item.action}
                      className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-3"
                    >
                      <div className="flex items-center gap-1.5 text-[#0B63CE]">
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums text-[11px] font-semibold">
                          Rule 0{idx + 1}
                        </span>
                      </div>
                      <p className={`mt-1.5 text-slate-700 ${t.small}`}>{item.action}</p>
                      <p className={`mt-1 font-display font-semibold text-slate-900 ${t.cardBody}`}>
                        {item.rule}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ),
      },

      /* Slide 7: Quick Reference Summary Table */
      {
        id: 's2-quick-ref',
        title: '5. Quick Reference Summary',
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                5. Quick Reference Summary
              </h3>
              <p className={`mt-1 text-slate-500 ${t.cardBody}`}>
                Match common business situations directly to the affected accounts
              </p>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Business Situation</th>
                    <th className="py-3 px-4">Accounts Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {data.quickReferenceTable.map((row) => (
                    <tr key={row.situation}>
                      <td className="py-3.5 px-4 text-slate-800">{row.situation}</td>
                      <td className="py-3.5 px-4 font-semibold text-[#0B4EA2]">
                        {row.accountsCreated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },

      /* Slide 8: Master Account Creation Table */
      {
        id: 's2-master-table',
        title: '6. Master Account Creation Table',
        content: (
          <div className="space-y-3.5">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                6. Master Account Creation Table
              </h3>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2.5 px-3.5">Category</th>
                    <th className="py-2.5 px-3.5">Real-World Examples</th>
                    <th className="py-2.5 px-3.5">Accounts to Create in Tally</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {data.classificationTable.map((row) => (
                    <tr key={row.category}>
                      <td className="py-2.5 px-3.5 font-semibold text-slate-900">
                        {row.category}
                      </td>
                      <td className="py-2.5 px-3.5 text-slate-700">{row.realWorldExamples}</td>
                      <td className="py-2.5 px-3.5 font-mono text-[#0B4EA2]">
                        {row.accountsToCreate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },

      /* Slide 9: Double-Entry Key Takeaway & Memory Trick */
      {
        id: 's2-takeaway',
        title: 'Key Takeaway & Double-Entry Rule',
        content: (
          <div className="space-y-4">
            <div className="rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0B4EA2]">
                <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className={`font-display font-bold tracking-tight ${t.slideHeading}`}>
                  Double-Entry Foundation & One-Line Memory Trick
                </h3>
              </div>
              <p className={`text-slate-900 font-medium ${t.body}`}>{cleanGoldenNote}</p>
              <p className={`text-slate-700 pt-2 border-t border-[#BFDBFE]/80 font-medium ${t.cardBody}`}>
                Memory Trick: {data.oneLineMemoryTrick}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {data.slideshowSummary.map((point, idx) => (
                <div
                  key={idx}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className={`text-slate-800 ${t.cardBody}`}>{point}</p>
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ];
  }, [cleanGoldenNote, data, sessionNumber, t]);

  return (
    <SlideDeckViewer
      deckId={deckId}
      sessionNumber={sessionNumber}
      subItemCode={subItemCode}
      subItemTitle={subItemTitle}
      deckTopicTitle={data.title}
      slides={slides}
      selectedLanguage={selectedLanguage}
      onSelectLanguage={onSelectLanguage}
      slideshowTrigger={slideshowTrigger}
    />
  );
}
