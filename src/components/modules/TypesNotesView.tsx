import { useMemo } from 'react';
import { Scale } from 'lucide-react';
import {
  TYPES_NOTES_DATA,
  type GoldenRuleBlock,
  type WorkedTypeExample,
} from '../../data/curriculumData';
import { TYPES_NOTES_MR } from '../../data/marathiNotesData';
import type { FontScaleKey } from '../../utils/viewerState';
import {
  SLIDE_TYPE_SCALES,
  SlideDeckViewer,
  type PresentationSlide,
  type SlideTypographyScale,
} from './SlideDeckViewer';

interface TypesNotesViewProps {
  deckId: string;
  sessionNumber: string;
  subItemCode: string;
  subItemTitle: string;
  fontScale: FontScaleKey;
  selectedLanguage: string;
  onSelectLanguage?: (code: string) => void;
  slideshowTrigger?: number;
}

function SlideGoldenRuleBanner({
  label,
  goldenRule,
  t,
}: {
  label: string;
  goldenRule: GoldenRuleBlock;
  t: SlideTypographyScale;
}) {
  return (
    <div className="rounded-xl bg-[#EBF3FF]/85 border border-[#C5DCFF] px-4 py-3.5">
      <div className="flex items-center gap-2 text-[#0057FF]">
        <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="font-display font-bold text-xs uppercase tracking-wide">
          Golden Rule — {label}
        </span>
      </div>
      <p className={`mt-1 font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
        {goldenRule.rule}
      </p>
      <div className={`mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 pt-2 border-t border-[#C5DCFF] ${t.small}`}>
        <p>{goldenRule.detail1}</p>
        <p>{goldenRule.detail2}</p>
      </div>
    </div>
  );
}

function SlideWorkedExamples({
  examples,
  t,
  tag,
}: {
  examples: WorkedTypeExample[];
  t: SlideTypographyScale;
  tag?: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {examples.map((ex) => (
        <div
          key={ex.title}
          className="rounded-md border border-slate-200 bg-white px-4 py-3.5 flex flex-col justify-between gap-2.5"
        >
          <div>
            {tag && (
              <p className="font-display text-[11px] font-semibold text-[#0B63CE] mb-0.5">
                {tag}
              </p>
            )}
            <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
              {ex.title}
            </h4>
            <p className={`mt-1 text-slate-700 ${t.cardBody}`}>{ex.explanation}</p>
          </div>
          <div className={`pt-2 border-t border-slate-200/80 font-mono tabular-nums font-semibold text-[#0B4EA2] ${t.small}`}>
            {ex.entry}
          </div>
        </div>
      ))}
    </div>
  );
}

export function TypesNotesView({
  deckId,
  sessionNumber,
  subItemCode,
  subItemTitle,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger,
}: TypesNotesViewProps) {
  const isMarathi = selectedLanguage === 'mr';
  const data = isMarathi ? TYPES_NOTES_MR : TYPES_NOTES_DATA;
  const t = SLIDE_TYPE_SCALES[fontScale];

  const slides: PresentationSlide[] = useMemo(() => {
    return [
      /* Slide 1: Cover, Three Golden Rules Strip & Classification Overview */
      {
        id: 's3-cover',
        title: 'Overview & Three Golden Rules',
        content: (
          <div className="space-y-4">
            <div className="border-b border-[#E5DDD2] pb-3.5">
              <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] text-[#0057FF]">
                {sessionNumber.toUpperCase()} / FOUNDATION MODULE
              </p>
              <h3
                className={`mt-1 font-serif font-bold tracking-tight text-[#0A2242] [text-wrap:balance] leading-tight ${t.coverTitle}`}
              >
                {data.title}
              </h3>
              <p className={`mt-1 text-[#0A2242]/75 font-medium ${t.subtitle}`}>
                {data.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {data.goldenRulesSummary.map((item) => (
                <div
                  key={item.type}
                  className="rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3"
                >
                  <p className="font-display text-xs font-semibold text-[#0B4EA2]">
                    {item.type} Account
                  </p>
                  <p className={`mt-1 font-display font-semibold text-slate-900 leading-snug ${t.cardBody}`}>
                    {item.rule}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2 px-3.5">Account Type</th>
                    <th className="py-2 px-3.5">Relates To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {data.section1.table.map((row) => (
                    <tr key={row.type}>
                      <td className="py-2 px-3.5 font-semibold text-slate-900">{row.type}</td>
                      <td className="py-2 px-3.5 text-slate-700">{row.relatesTo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },

      /* Slide 2: Personal Account — Meaning & 3 Subtypes */
      {
        id: 's3-personal-subtypes',
        title: `${data.section2.heading} — Subtypes`,
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section2.heading}
              </h3>
              <p className={`mt-1 text-slate-700 ${t.body}`}>{data.section2.meaning}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
              {data.section2.subtypes.map((sub) => (
                <div
                  key={sub.title}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between"
                >
                  <div>
                    <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                      {sub.title}
                    </h4>
                    <p className={`mt-1 text-slate-600 ${t.small}`}>{sub.desc}</p>
                    <ul className={`mt-2.5 space-y-1 list-disc pl-4 text-slate-800 marker:text-[#0B63CE] ${t.cardBody}`}>
                      {sub.examples.map((ex) => (
                        <li key={ex}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                  {sub.note && (
                    <p className={`mt-3 pt-2 border-t border-slate-200/80 text-slate-600 ${t.small}`}>
                      Note: {sub.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ),
      },

      /* Slide 3: Personal Account — Golden Rule & Worked Examples */
      {
        id: 's3-personal-examples',
        title: 'Personal Account — Golden Rule & Examples',
        content: (
          <div className="space-y-4">
            <SlideGoldenRuleBanner
              label="Personal Account"
              goldenRule={data.section2.goldenRule}
              t={t}
            />
            <div>
              <p className="font-display text-xs font-semibold text-slate-500 mb-2">
                Worked Journal Examples
              </p>
              <SlideWorkedExamples examples={data.section2.examples} t={t} />
            </div>
          </div>
        ),
      },

      /* Slide 4: Real Account — Tangible vs Intangible & Golden Rule */
      {
        id: 's3-real-account',
        title: data.section3.heading,
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section3.heading}
              </h3>
              <p className={`mt-1 text-slate-700 ${t.body}`}>{data.section3.meaning}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {data.section3.types.map((group) => (
                <div
                  key={group.title}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-4 py-3.5"
                >
                  <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                    {group.title}
                  </h4>
                  <ul className={`mt-2 grid grid-cols-2 gap-x-3 gap-y-1 list-disc pl-4 text-slate-800 marker:text-[#0B63CE] ${t.cardBody}`}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <SlideGoldenRuleBanner
              label="Real Account"
              goldenRule={data.section3.goldenRule}
              t={t}
            />
          </div>
        ),
      },

      /* Slide 5: Nominal Account — 4 Categories & Golden Rule */
      {
        id: 's3-nominal-account',
        title: data.section4.heading,
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section4.heading}
              </h3>
              <p className={`mt-1 text-slate-700 ${t.body}`}>{data.section4.meaning}</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {data.section4.categories.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-3"
                >
                  <h4 className={`font-display font-semibold text-slate-900 ${t.cardTitle}`}>
                    {cat.title}
                  </h4>
                  <ul className={`mt-2 space-y-1 list-disc pl-4 text-slate-700 marker:text-[#0B63CE] ${t.small}`}>
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <SlideGoldenRuleBanner
              label="Nominal Account"
              goldenRule={data.section4.goldenRule}
              t={t}
            />
          </div>
        ),
      },

      /* Slide 6: Worked Examples — Real & Nominal Accounts */
      {
        id: 's3-real-nominal-examples',
        title: 'Worked Examples — Real & Nominal Accounts',
        content: (
          <div className="space-y-3.5">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                Worked Examples: Real & Nominal Accounts
              </h3>
            </div>
            <SlideWorkedExamples
              examples={data.section3.examples}
              t={t}
              tag="Real Account Example"
            />
            <SlideWorkedExamples
              examples={data.section4.examples}
              t={t}
              tag="Nominal Account Example"
            />
          </div>
        ),
      },

      /* Slide 7: Quick Comparison Table */
      {
        id: 's3-comparison',
        title: data.section5.heading,
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section5.heading}
              </h3>
              <p className={`mt-1 text-slate-500 ${t.cardBody}`}>
                Side-by-side summary of all three account types and their Golden Rules
              </p>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Relates To</th>
                    <th className="py-3 px-4">Common Examples</th>
                    <th className="py-3 px-4">Golden Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {data.section5.table.map((row) => (
                    <tr key={row.type}>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">{row.relatesTo}</td>
                      <td className="py-3.5 px-4 text-slate-700">{row.examples}</td>
                      <td className="py-3.5 px-4 font-semibold text-[#0B4EA2]">
                        {row.goldenRule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },

      /* Slide 8: Master Ledger Classification Reference */
      {
        id: 's3-master-coverage',
        title: data.section6.heading,
        content: (
          <div className="space-y-3">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] tracking-tight ${t.slideHeading}`}>
                {data.section6.heading}
              </h3>
              <p className={`mt-0.5 text-slate-600 ${t.small}`}>{data.section6.intro}</p>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className={`w-full text-left border-collapse ${t.tableCell}`}>
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2 px-3.5">Ledger Account</th>
                    <th className="py-2 px-3.5">Classification</th>
                    <th className="py-2 px-3.5">Accounting Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {data.section6.table.map((row) => (
                    <tr key={row.account}>
                      <td className="py-2 px-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        {row.account}
                      </td>
                      <td className="py-2 px-3.5 font-semibold text-[#0B63CE] whitespace-nowrap">
                        {row.classification}
                      </td>
                      <td className="py-2 px-3.5 text-slate-700">{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
      deckTopicTitle={data.title}
      slides={slides}
      selectedLanguage={selectedLanguage}
      onSelectLanguage={onSelectLanguage}
      slideshowTrigger={slideshowTrigger}
    />
  );
}
