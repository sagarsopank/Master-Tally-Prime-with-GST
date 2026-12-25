import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FolderTree,
  Layers,
  Scale,
  TrendingUp,
} from 'lucide-react';
import {
  GROUP_QUICK_TRAPS,
  PRIMARY_BALANCE_SHEET_GROUPS,
  PRIMARY_PNL_GROUPS,
  SUB_GROUPS,
  type TallyGroupItem,
} from '../../data/sessionFiveNotesData';
import type { FontScaleKey } from '../../utils/viewerState';
import {
  SLIDE_TYPE_SCALES,
  SlideDeckViewer,
  type PresentationSlide,
  type SlideTypographyScale,
} from './SlideDeckViewer';

interface SessionFiveNotesDeckProps {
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

function GroupDetailCard({
  group,
  isMarathi,
  t,
  compact = false,
}: {
  group: TallyGroupItem;
  isMarathi: boolean;
  t: SlideTypographyScale;
  compact?: boolean;
}) {
  const isPnl = group.statement === 'Profit & Loss A/c';
  const accentBg = isPnl
    ? 'bg-emerald-50/45 border-emerald-200/80'
    : 'bg-[#EFF6FF]/45 border-[#BFDBFE]';
  const accentText = isPnl ? 'text-emerald-800' : 'text-[#0B4EA2]';

  return (
    <div
      className={`rounded-md border ${accentBg} ${
        compact ? 'p-3.5 gap-2.5' : 'p-4 sm:p-5 gap-3'
      } flex flex-col justify-between h-full`}
    >
      <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={`font-mono text-[11px] font-semibold ${accentText}`}>
              {group.kind === 'primary'
                ? `Primary Group #${String(group.number).padStart(2, '0')} · ${group.statement}`
                : `Sub-Group #${String(group.number).padStart(2, '0')} · Under ${group.parentPrimary}`}
            </p>
            <h4 className={`font-display font-bold text-slate-900 mt-0.5 ${t.cardTitle}`}>
              {group.name}
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500 shrink-0">
            {group.nature === 'Capital Nature' ? 'Capital' : 'Revenue'}
          </span>
        </div>

        <p
          lang={isMarathi ? 'mr' : 'en'}
          className={`text-slate-700 leading-relaxed ${compact ? t.small : t.cardBody}`}
        >
          {isMarathi ? group.explanationMr : group.explanationEn}
        </p>
      </div>

      <div className={`rounded bg-white border border-slate-200/90 ${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}>
        <p className="font-display text-[11px] font-semibold text-slate-500">
          {isMarathi ? '4 Example Ledgers in Tally Prime' : '4 Example Ledgers in Tally Prime'}
        </p>
        <ol
          className={`mt-1.5 ${
            compact ? 'space-y-0.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1'
          } list-decimal pl-4 text-slate-800 font-medium ${t.small}`}
        >
          {group.examples.map((ledger) => (
            <li key={ledger}>{ledger}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function SessionFiveNotesDeck({
  deckId,
  sessionNumber,
  subItemCode,
  subItemTitle,
  topicTitle,
  fontScale,
  selectedLanguage,
  onSelectLanguage,
  slideshowTrigger,
}: SessionFiveNotesDeckProps) {
  const isMarathi = selectedLanguage === 'mr';
  const t = SLIDE_TYPE_SCALES[fontScale];

  const slides: PresentationSlide[] = useMemo(() => {
    const bs = PRIMARY_BALANCE_SHEET_GROUPS;
    const pnl = PRIMARY_PNL_GROUPS;
    const sub = SUB_GROUPS;

    return [
      // SLIDE 1: Overview — 28 Predefined Groups in Tally Prime
      {
        id: 's5-slide-01-overview',
        title: '1. Tally Prime Accounting Groups Overview',
        content: (
          <div className="space-y-5">
            <div className="border-b border-[#E5DDD2] pb-3.5">
              <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] text-[#0057FF]">
                SESSION 05 / TALLY PRIME CORE STRUCTURE
              </p>
              <h3 className={`font-serif font-bold text-[#0A2242] mt-1 leading-tight ${t.coverTitle}`}>
                Tally Prime Accounting Groups (28 Predefined)
              </h3>
              <p
                lang={isMarathi ? 'mr' : 'en'}
                className={`text-[#0A2242]/80 mt-1.5 ${t.body}`}
              >
                {isMarathi
                  ? 'Tally Prime मध्ये प्रत्येक ledger एका Accounting Group च्या खाली create केला जातो. या Group वरूनच ठरते की तो ledger Balance Sheet मध्ये जाईल की Profit & Loss Account मध्ये.'
                  : 'Every ledger in Tally Prime must be created under an Accounting Group. Primary groups directly determine whether an account appears in the Balance Sheet or the Profit & Loss Account.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4">
                <p className="font-mono text-2xl font-bold text-[#0B63CE] tabular-nums">09</p>
                <p className={`font-serif font-bold text-[#0A2242] mt-1 ${t.cardTitle}`}>
                  Balance Sheet Primary Groups
                </p>
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 mt-1 ${t.small}`}>
                  {isMarathi
                    ? 'Capital Nature चे 9 मुख्य groups — Assets, Liabilities आणि Capital साठी.'
                    : 'Capital Nature — assets, liabilities, capital, loans, investments, and branches.'}
                </p>
              </div>

              <div className="rounded-md border border-emerald-200 bg-emerald-50/55 p-4">
                <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">06</p>
                <p className={`font-serif font-bold text-[#0A2242] mt-1 ${t.cardTitle}`}>
                  Profit &amp; Loss Primary Groups
                </p>
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 mt-1 ${t.small}`}>
                  {isMarathi
                    ? 'Revenue Nature चे 6 मुख्य groups — Purchase, Sales, Income आणि Expenses साठी.'
                    : 'Revenue Nature — purchases, sales, direct & indirect incomes and expenses.'}
                </p>
              </div>

              <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">13</p>
                <p className={`font-serif font-bold text-[#0A2242] mt-1 ${t.cardTitle}`}>
                  Predefined Sub-Groups
                </p>
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 mt-1 ${t.small}`}>
                  {isMarathi
                    ? 'Primary groups च्या आत असलेले 13 sub-groups जे specific ledgers नीट organize करतात.'
                    : 'Sit inside Primary Groups to organize specific ledgers like Bank, Cash, GST, Debtors & Creditors.'}
                </p>
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FolderTree className="w-4.5 h-4.5 text-[#0B63CE] shrink-0" aria-hidden="true" />
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-800 font-medium ${t.small}`}>
                  {isMarathi
                    ? 'Formula लक्षात ठेवा: 15 Primary Groups (9 Balance Sheet + 6 P&L) + 13 Sub-Groups = 28 Predefined Groups.'
                    : 'Remember the Tally Prime formula: 15 Primary Groups (9 Balance Sheet + 6 P&L) + 13 Sub-Groups = 28 Predefined Groups.'}
                </p>
              </div>
            </div>
          </div>
        ),
      },

      // SLIDE 2: Master List of All 15 Primary Groups
      {
        id: 's5-slide-02-primary-chart',
        title: '2. Master Chart: All 15 Primary Groups',
        content: (
          <div className="space-y-4">
            <div>
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                The 15 Primary Groups in Tally Prime
              </h3>
              <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 mt-0.5 ${t.small}`}>
                {isMarathi
                  ? 'Primary groups थेट ठरवतात की एखादा ledger Balance Sheet (Capital Nature) मध्ये दिसेल की Profit & Loss A/c (Revenue Nature) मध्ये.'
                  : 'Primary groups directly decide whether a ledger impacts the Balance Sheet (Capital Nature) or Profit & Loss Account (Revenue Nature).'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 9 Balance Sheet Primary Groups */}
              <div className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF]/40 p-4">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#BFDBFE]/80">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-[#0B63CE]" aria-hidden="true" />
                    <h4 className={`font-display font-bold text-[#0B4EA2] ${t.cardTitle}`}>
                      Balance Sheet (Capital Nature · 9)
                    </h4>
                  </div>
                </div>
                <ol className={`grid grid-cols-1 sm:grid-cols-2 gap-1.5 ${t.small}`}>
                  {bs.map((g) => (
                    <li
                      key={g.id}
                      className="rounded bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-2"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#0B63CE] tabular-nums">
                        {String(g.number).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-slate-800 truncate">{g.name}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 6 Profit & Loss Primary Groups */}
              <div className="rounded-md border border-emerald-200 bg-emerald-50/40 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-emerald-200/80">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <h4 className={`font-display font-bold text-emerald-900 ${t.cardTitle}`}>
                        Profit &amp; Loss A/c (Revenue Nature · 6)
                      </h4>
                    </div>
                  </div>
                  <ol className={`space-y-1.5 ${t.small}`}>
                    {pnl.map((g) => (
                      <li
                        key={g.id}
                        className="rounded bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-2"
                      >
                        <span className="font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
                          {String(g.number).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-slate-800">{g.name}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p
                  lang={isMarathi ? 'mr' : 'en'}
                  className={`mt-3 pt-2.5 border-t border-emerald-200/70 text-emerald-900 font-medium ${t.small}`}
                >
                  {isMarathi
                    ? 'Tip: सर्व 6 Revenue groups चा balance वर्षअखेरीस Net Profit / Loss काढण्यासाठी वापरला जातो.'
                    : 'Tip: All 6 Revenue groups close into Gross Profit and Net Profit at financial year-end.'}
                </p>
              </div>
            </div>
          </div>
        ),
      },

      // SLIDE 3: Primary Groups 1–2 (Branch / Divisions & Capital Account)
      {
        id: 's5-slide-03-bs-1-2',
        title: '3. Balance Sheet Groups: 1 & 2',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Branch / Divisions &amp; Capital Account
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Balance Sheet · 1–2 of 9
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={bs[0]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={bs[1]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 4: Primary Groups 3–4 (Current Assets & Current Liabilities)
      {
        id: 's5-slide-04-bs-3-4',
        title: '4. Balance Sheet Groups: 3 & 4',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Current Assets &amp; Current Liabilities
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Balance Sheet · 3–4 of 9
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={bs[2]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={bs[3]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 5: Primary Groups 5–6 (Fixed Assets & Investments)
      {
        id: 's5-slide-05-bs-5-6',
        title: '5. Balance Sheet Groups: 5 & 6',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Fixed Assets &amp; Investments
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Balance Sheet · 5–6 of 9
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={bs[4]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={bs[5]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 6: Primary Groups 7–9 (Loans Liability, Misc. Expenses Asset, Suspense A/c)
      {
        id: 's5-slide-06-bs-7-9',
        title: '6. Balance Sheet Groups: 7, 8 & 9',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Loans (Liability), Misc. Expenses (ASSET) &amp; Suspense A/c
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Balance Sheet · 7–9 of 9
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 flex-1">
              <GroupDetailCard group={bs[6]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={bs[7]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={bs[8]} isMarathi={isMarathi} t={t} compact />
            </div>
          </div>
        ),
      },

      // SLIDE 7: Primary Groups 10–11 (Direct Expenses & Direct Incomes)
      {
        id: 's5-slide-07-pnl-10-11',
        title: '7. Profit & Loss Groups: Direct Expenses & Incomes',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Direct Expenses &amp; Direct Incomes
              </h3>
              <span className="font-mono text-xs text-emerald-700 font-semibold">
                Profit &amp; Loss · 10–11 of 15
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={pnl[0]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={pnl[1]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 8: Primary Groups 12–13 (Indirect Expenses & Indirect Incomes)
      {
        id: 's5-slide-08-pnl-12-13',
        title: '8. Profit & Loss Groups: Indirect Expenses & Incomes',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Indirect Expenses &amp; Indirect Incomes
              </h3>
              <span className="font-mono text-xs text-emerald-700 font-semibold">
                Profit &amp; Loss · 12–13 of 15
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={pnl[2]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={pnl[3]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 9: Primary Groups 14–15 (Purchase Accounts & Sales Accounts)
      {
        id: 's5-slide-09-pnl-14-15',
        title: '9. Profit & Loss Groups: Purchase & Sales Accounts',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Purchase Accounts &amp; Sales Accounts
              </h3>
              <span className="font-mono text-xs text-emerald-700 font-semibold">
                Profit &amp; Loss · 14–15 of 15
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={pnl[4]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={pnl[5]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 10: Master Table of All 13 Sub-Groups & Under Primary Group
      {
        id: 's5-slide-10-subgroups-table',
        title: '10. Master Chart: All 13 Sub-Groups',
        content: (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                  The 13 Predefined Sub-Groups in Tally Prime
                </h3>
                <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 mt-0.5 ${t.small}`}>
                  {isMarathi
                    ? 'Sub-groups हे Primary Groups च्या आत बसतात आणि विशिष्ट प्रकारचे ledgers (Bank, Cash, GST, Debtors, Creditors) नीट वेगळे ठेवतात.'
                    : 'Sub-groups sit inside Primary Groups to neatly organize specific categories of Balance Sheet ledgers.'}
                </p>
              </div>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                13 Sub-Groups → 4 Primary Parents
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {sub.map((sg) => (
                <div
                  key={sg.id}
                  className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums shrink-0">
                      {String(sg.number).padStart(2, '0')}
                    </span>
                    <span className={`font-semibold text-slate-900 truncate ${t.small}`}>
                      {sg.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-medium text-[#0B4EA2]">
                    <ArrowRight className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    <span>{sg.parentPrimary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },

      // SLIDE 11: Sub-Groups under Capital Account & Loans (Liability) — 4 Sub-Groups (2x2 or 2 slides? Wait: 4 items with 4 examples each fits cleaner in 2 slides of 2! Let's split cleanly so zero overflow!)
      // Let's check: Slide 11 = Reserves & Surplus + Bank OD A/c; Slide 12 = Secured Loans + Unsecured Loans; Slide 13 = Duties & Taxes + Provisions + Sundry Creditors; Slide 14 = Bank Accounts + Cash-in-Hand + Deposits (Asset); Slide 15 = Loans & Advances (Asset) + Stock-in-Hand + Sundry Debtors; Slide 16 = Common Tally Group Traps & Quick Cheat Sheet!
      {
        id: 's5-slide-11-sub-cap-od',
        title: '11. Sub-Groups: Reserves & Surplus + Bank OD A/c',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Reserves &amp; Surplus and Bank OD A/c
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Sub-Groups · 1–2 of 13
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={sub[0]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={sub[1]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 12: Sub-Groups under Loans (Liability) — Secured Loans & Unsecured Loans
      {
        id: 's5-slide-12-sub-loans',
        title: '12. Sub-Groups: Secured & Unsecured Loans',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Secured Loans &amp; Unsecured Loans
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Under Loans (Liability) · 3–4 of 13
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <GroupDetailCard group={sub[2]} isMarathi={isMarathi} t={t} />
              <GroupDetailCard group={sub[3]} isMarathi={isMarathi} t={t} />
            </div>
          </div>
        ),
      },

      // SLIDE 13: Sub-Groups under Current Liabilities (Duties & Taxes, Provisions, Sundry Creditors)
      {
        id: 's5-slide-13-sub-curr-liab',
        title: '13. Sub-Groups under Current Liabilities (3)',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Duties &amp; Taxes, Provisions &amp; Sundry Creditors
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Under Current Liabilities · 5–7 of 13
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 flex-1">
              <GroupDetailCard group={sub[4]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[5]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[6]} isMarathi={isMarathi} t={t} compact />
            </div>
          </div>
        ),
      },

      // SLIDE 14: Sub-Groups under Current Assets — Part 1 (Bank Accounts, Cash-in-Hand, Deposits Asset)
      {
        id: 's5-slide-14-sub-curr-assets-1',
        title: '14. Sub-Groups under Current Assets (Part 1)',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Bank Accounts, Cash-in-Hand &amp; Deposits (Asset)
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Under Current Assets · 8–10 of 13
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 flex-1">
              <GroupDetailCard group={sub[7]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[8]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[9]} isMarathi={isMarathi} t={t} compact />
            </div>
          </div>
        ),
      },

      // SLIDE 15: Sub-Groups under Current Assets — Part 2 (Loans & Advances Asset, Stock-in-Hand, Sundry Debtors)
      {
        id: 's5-slide-15-sub-curr-assets-2',
        title: '15. Sub-Groups under Current Assets (Part 2)',
        content: (
          <div className="space-y-3.5 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                Loans &amp; Advances (Asset), Stock-in-Hand &amp; Sundry Debtors
              </h3>
              <span className="font-mono text-xs text-[#0B63CE] font-semibold">
                Under Current Assets · 11–13 of 13
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 flex-1">
              <GroupDetailCard group={sub[10]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[11]} isMarathi={isMarathi} t={t} compact />
              <GroupDetailCard group={sub[12]} isMarathi={isMarathi} t={t} compact />
            </div>
          </div>
        ),
      },

      // SLIDE 16: Common Exam Traps & Group Selection Cheat Sheet
      {
        id: 's5-slide-16-traps',
        title: '16. Quick Selection Cheat Sheet & Common Traps',
        content: (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-amber-600 shrink-0" aria-hidden="true" />
                <h3 className={`font-serif font-bold text-[#0A2242] ${t.slideHeading}`}>
                  6 Common Ledger Grouping Traps to Remember
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#0B63CE]" aria-hidden="true" />
                Ready for 50-MCQ Quiz
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {GROUP_QUICK_TRAPS.map((trap) => (
                <div
                  key={trap.id}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className={`font-serif font-bold text-[#0A2242] ${t.small}`}>
                      {trap.ledgerExample}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] font-semibold text-[#0B63CE]">
                    → {trap.correctGroup}
                  </p>
                  <p lang={isMarathi ? 'mr' : 'en'} className={`text-slate-600 leading-snug ${t.small}`}>
                    {isMarathi ? trap.reasonMr : trap.reasonEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF]/60 px-4 py-2.5 flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-[#0B63CE] shrink-0" aria-hidden="true" />
              <p lang={isMarathi ? 'mr' : 'en'} className={`text-[#0B4EA2] font-medium ${t.small}`}>
                {isMarathi
                  ? 'आता 5.2 Groups Quiz (50 MCQs) solve करा आणि प्रत्येक ledger साठी बरोबर Tally Prime Group ओळखण्याची practice करा!'
                  : 'Next up: Practice placing 50 real-world ledgers into their exact Tally Prime Accounting Group in Quiz 5.2.'}
              </p>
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
