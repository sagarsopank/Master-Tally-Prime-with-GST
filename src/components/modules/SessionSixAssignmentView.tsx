import { useMemo, useState } from 'react';
import { Building2, Check, Filter, FolderTree, RotateCcw } from 'lucide-react';
import {
  SESSION_06_LEDGER_ASSIGNMENTS,
  type CompanyLedgerAssignment,
} from '../../data/sessionSixAssignmentData';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface SessionSixAssignmentViewProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

export function SessionSixAssignmentView({
  fontScale,
  selectedLanguage,
}: SessionSixAssignmentViewProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';

  const [activeAssignmentId, setActiveAssignmentId] = useState<string>(
    SESSION_06_LEDGER_ASSIGNMENTS[0].id
  );
  const [selectedSubGroup, setSelectedSubGroup] = useState<string>('ALL');
  const [checkedLedgers, setCheckedLedgers] = useState<Record<string, boolean>>({});

  const activeAssignment: CompanyLedgerAssignment = useMemo(
    () =>
      SESSION_06_LEDGER_ASSIGNMENTS.find((a) => a.id === activeAssignmentId) ??
      SESSION_06_LEDGER_ASSIGNMENTS[0],
    [activeAssignmentId]
  );

  const handleSelectAssignment = (id: string) => {
    setActiveAssignmentId(id);
    setSelectedSubGroup('ALL');
  };

  const totalLedgersInActive = useMemo(
    () => activeAssignment.subGroupTasks.reduce((sum, g) => sum + g.ledgers.length, 0),
    [activeAssignment]
  );

  const completedLedgersInActive = useMemo(() => {
    let count = 0;
    activeAssignment.subGroupTasks.forEach((group) => {
      group.ledgers.forEach((ledger) => {
        if (checkedLedgers[`${activeAssignment.id}::${group.subGroup}::${ledger}`]) {
          count += 1;
        }
      });
    });
    return count;
  }, [activeAssignment, checkedLedgers]);

  const visibleGroups = useMemo(() => {
    if (selectedSubGroup === 'ALL') {
      return activeAssignment.subGroupTasks;
    }
    return activeAssignment.subGroupTasks.filter((g) => g.subGroup === selectedSubGroup);
  }, [activeAssignment, selectedSubGroup]);

  // Precompute continuous 1-based ledger serial numbers across the active company
  const ledgerSerialMap = useMemo(() => {
    const map = new Map<string, number>();
    let serial = 0;
    activeAssignment.subGroupTasks.forEach((group) => {
      group.ledgers.forEach((ledger) => {
        serial += 1;
        map.set(`${group.subGroup}::${ledger}`, serial);
      });
    });
    return map;
  }, [activeAssignment]);

  const toggleLedger = (subGroup: string, ledger: string) => {
    const key = `${activeAssignment.id}::${subGroup}::${ledger}`;
    setCheckedLedgers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleEntireSubGroup = (subGroup: string, ledgers: readonly string[]) => {
    const allChecked = ledgers.every(
      (l) => checkedLedgers[`${activeAssignment.id}::${subGroup}::${l}`]
    );
    setCheckedLedgers((prev) => {
      const next = { ...prev };
      ledgers.forEach((l) => {
        next[`${activeAssignment.id}::${subGroup}::${l}`] = !allChecked;
      });
      return next;
    });
  };

  const handleResetActive = () => {
    setCheckedLedgers((prev) => {
      const next = { ...prev };
      activeAssignment.subGroupTasks.forEach((group) => {
        group.ledgers.forEach((ledger) => {
          delete next[`${activeAssignment.id}::${group.subGroup}::${ledger}`];
        });
      });
      return next;
    });
  };

  return (
    <div data-testid="session6-assignment-view" className="space-y-5">
      {/* Compact Header & Progress Tracker */}
      <header className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="min-w-0 flex-1">
          <h2 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-xl sm:text-2xl">
            Ledger Creation Assignment
          </h2>
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs sm:text-sm text-slate-600 mt-1"
          >
            {isMarathi
              ? 'Session 05 मध्ये आधीच तयार केलेली Company Tally Prime मध्ये उघडा आणि प्रत्येक तयार केलेल्या Accounting Sub-Group च्या खाली दिलेले 3 Ledgers तयार करा.'
              : 'Open your already-created Session 05 company in Tally Prime and create all 3 listed Ledgers under each existing Accounting Sub-Group.'}
          </p>
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[0.8125rem] bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-1.5">
            <span className="text-slate-500">Lab Checklist:</span>
            <strong className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              {completedLedgersInActive}/{totalLedgersInActive}
            </strong>
          </div>
          {completedLedgersInActive > 0 && (
            <button
              type="button"
              onClick={handleResetActive}
              aria-label="Reset ledger checklist for current company"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* Company Assignment Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Company ledger creation assignments"
        className="no-print flex flex-wrap items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] p-1"
      >
        {SESSION_06_LEDGER_ASSIGNMENTS.map((assign) => {
          const isActive = assign.id === activeAssignment.id;
          return (
            <button
              key={assign.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectAssignment(assign.id)}
              className={`px-3 py-1.5 rounded text-xs sm:text-[0.8125rem] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] cursor-pointer ${
                isActive
                  ? 'bg-[#0B63CE] text-white'
                  : 'text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {assign.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Already-Created Company Context Strip & Sub-Group Filter */}
      <section
        aria-label="Selected company summary"
        className="rounded-md border border-slate-200 bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <Building2 className="w-4.5 h-4.5 text-[#0B63CE] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-[#0F2942] leading-snug">
              {activeAssignment.companyName}
            </h3>
            <p className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span>{activeAssignment.businessType}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums">FY {activeAssignment.financialYear}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
                {activeAssignment.subGroupTasks.length} Sub-Groups × 3 = {totalLedgersInActive} Ledgers
              </span>
            </p>
          </div>
        </div>

        {/* Interactive Sub-Group Filter */}
        <div className="no-print flex items-center gap-2 shrink-0">
          <label
            htmlFor="s6-subgroup-filter"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap"
          >
            <Filter className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span>Sub-Group:</span>
          </label>
          <select
            id="s6-subgroup-filter"
            value={selectedSubGroup}
            onChange={(e) => setSelectedSubGroup(e.target.value)}
            className="h-8 max-w-[230px] rounded border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63CE]"
          >
            <option value="ALL">
              All Sub-Groups ({activeAssignment.subGroupTasks.length})
            </option>
            {activeAssignment.subGroupTasks.map((g, i) => (
              <option key={g.subGroup} value={g.subGroup}>
                {String(i + 1).padStart(2, '0')}. {g.subGroup}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Ledgers Creation Task Table grouped cleanly by Accounting Sub-Group */}
      <section aria-label="Ledgers to create under accounting sub-groups" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-[#0B63CE] shrink-0" aria-hidden="true" />
            <h3 className="font-display font-bold text-base sm:text-lg text-[#0F2942]">
              Create following Ledger Masters under Accounting Sub-Groups
            </h3>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            Showing {visibleGroups.length * 3} of {totalLedgersInActive} Ledgers
          </span>
        </div>

        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className={`w-full border-collapse text-left ${scaleSpec.bodyClass}`}>
            <thead>
              <tr className="bg-[#0F2942] text-white text-xs sm:text-sm">
                <th className="py-2.5 px-3 font-mono font-semibold w-12 text-center border-r border-white/15">
                  #
                </th>
                <th className="py-2.5 px-4 font-display font-semibold border-r border-white/15">
                  Ledger Name
                </th>
                <th className="py-2.5 px-4 font-display font-semibold border-r border-white/15">
                  Under (Accounting Sub-Group)
                </th>
                <th className="py-2.5 px-4 font-display font-semibold hidden md:table-cell">
                  Primary Group
                </th>
                <th className="no-print py-2.5 px-3 font-display font-semibold w-20 text-center border-l border-white/15">
                  Done
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleGroups.map((group) => {
                const groupIndex = activeAssignment.subGroupTasks.findIndex(
                  (g) => g.subGroup === group.subGroup
                );
                const doneInGroup = group.ledgers.filter(
                  (l) => checkedLedgers[`${activeAssignment.id}::${group.subGroup}::${l}`]
                ).length;
                const allGroupDone = doneInGroup === group.ledgers.length;

                return (
                  <GroupLedgerRows
                    key={group.subGroup}
                    groupNumber={groupIndex + 1}
                    subGroup={group.subGroup}
                    primaryGroup={group.primaryGroup}
                    ledgers={group.ledgers}
                    doneInGroup={doneInGroup}
                    allGroupDone={allGroupDone}
                    activeAssignmentId={activeAssignment.id}
                    checkedLedgers={checkedLedgers}
                    ledgerSerialMap={ledgerSerialMap}
                    onToggleLedger={toggleLedger}
                    onToggleEntireSubGroup={toggleEntireSubGroup}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

interface GroupLedgerRowsProps {
  groupNumber: number;
  subGroup: string;
  primaryGroup: string;
  ledgers: readonly [string, string, string];
  doneInGroup: number;
  allGroupDone: boolean;
  activeAssignmentId: string;
  checkedLedgers: Record<string, boolean>;
  ledgerSerialMap: Map<string, number>;
  onToggleLedger: (subGroup: string, ledger: string) => void;
  onToggleEntireSubGroup: (subGroup: string, ledgers: readonly string[]) => void;
}

function GroupLedgerRows({
  groupNumber,
  subGroup,
  primaryGroup,
  ledgers,
  doneInGroup,
  allGroupDone,
  activeAssignmentId,
  checkedLedgers,
  ledgerSerialMap,
  onToggleLedger,
  onToggleEntireSubGroup,
}: GroupLedgerRowsProps) {
  return (
    <>
      {/* Sub-Group Band Row */}
      <tr className="bg-[#EFF6FF]/70 border-t border-slate-300/90">
        <td
          colSpan={4}
          className="py-2 px-3.5 text-xs sm:text-[0.8125rem] font-display text-[#0F2942]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono tabular-nums font-semibold text-[#0B63CE]">
                Sub-Group {String(groupNumber).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <strong className="font-bold text-[#0F2942]">{subGroup}</strong>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">Primary: {primaryGroup}</span>
            </div>
            <span className="no-print font-mono tabular-nums text-[11px] font-semibold text-slate-600">
              {doneInGroup}/{ledgers.length} created
            </span>
          </div>
        </td>
        <td className="no-print py-2 px-3 text-center border-l border-slate-200/80">
          <button
            type="button"
            onClick={() => onToggleEntireSubGroup(subGroup, ledgers)}
            aria-label={`Mark all 3 ledgers under ${subGroup} as created`}
            aria-pressed={allGroupDone}
            title={allGroupDone ? 'Uncheck all 3 in this sub-group' : 'Check all 3 in this sub-group'}
            className={`text-[11px] font-semibold px-2 py-0.5 rounded border transition-colors cursor-pointer ${
              allGroupDone
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-300 text-slate-600 hover:border-[#0B63CE] hover:text-[#0B63CE]'
            }`}
          >
            {allGroupDone ? 'All ✓' : 'All'}
          </button>
        </td>
      </tr>

      {/* 3 Ledger Rows under this Sub-Group */}
      {ledgers.map((ledger) => {
        const taskKey = `${activeAssignmentId}::${subGroup}::${ledger}`;
        const isDone = Boolean(checkedLedgers[taskKey]);
        const serial = ledgerSerialMap.get(`${subGroup}::${ledger}`) ?? 0;

        return (
          <tr
            key={ledger}
            className={`border-t border-slate-200/90 transition-colors ${
              isDone ? 'bg-emerald-50/45' : 'hover:bg-slate-50/80'
            }`}
          >
            <td className="py-2 px-3 text-center font-mono tabular-nums text-xs text-slate-500 border-r border-slate-200">
              {String(serial).padStart(2, '0')}
            </td>
            <td className="py-2 px-4 font-medium text-slate-900 border-r border-slate-200">
              {ledger}
            </td>
            <td className="py-2 px-4 text-[#0B4EA2] font-medium border-r border-slate-200">
              {subGroup}
            </td>
            <td className="py-2 px-4 text-slate-600 hidden md:table-cell">
              {primaryGroup}
            </td>
            <td className="no-print py-2 px-3 text-center border-l border-slate-200">
              <button
                type="button"
                onClick={() => onToggleLedger(subGroup, ledger)}
                aria-label={`Mark ${ledger} as created`}
                aria-pressed={isDone}
                className={`w-5 h-5 rounded-xs border inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] cursor-pointer ${
                  isDone
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-300 text-transparent hover:border-[#0B63CE]'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </td>
          </tr>
        );
      })}
    </>
  );
}
