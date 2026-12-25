import { useMemo, useState } from 'react';
import { Building2, Check, FolderTree, RotateCcw } from 'lucide-react';
import {
  SESSION_05_ASSIGNMENTS,
  type TallyGroupAssignment,
} from '../../data/sessionFiveAssignmentData';
import { FONT_SCALE_SPECS, type FontScaleKey } from '../../utils/viewerState';

interface SessionFiveAssignmentViewProps {
  fontScale: FontScaleKey;
  selectedLanguage: string;
}

export function SessionFiveAssignmentView({
  fontScale,
  selectedLanguage,
}: SessionFiveAssignmentViewProps) {
  const scaleSpec = FONT_SCALE_SPECS[fontScale];
  const isMarathi = selectedLanguage === 'mr';

  const [activeAssignmentId, setActiveAssignmentId] = useState<string>(
    SESSION_05_ASSIGNMENTS[0].id
  );
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const activeAssignment: TallyGroupAssignment = useMemo(
    () =>
      SESSION_05_ASSIGNMENTS.find((a) => a.id === activeAssignmentId) ??
      SESSION_05_ASSIGNMENTS[0],
    [activeAssignmentId]
  );

  const companyCheckKey = `${activeAssignment.id}::company`;
  const isCompanyChecked = Boolean(checkedTasks[companyCheckKey]);

  const totalTasksInActive = 1 + activeAssignment.groupMasters.length;
  const completedTasksInActive = useMemo(() => {
    let count = isCompanyChecked ? 1 : 0;
    activeAssignment.groupMasters.forEach((row) => {
      if (checkedTasks[`${activeAssignment.id}::${row.subGroup}`]) {
        count += 1;
      }
    });
    return count;
  }, [activeAssignment, checkedTasks, isCompanyChecked]);

  const toggleTask = (key: string) => {
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetActive = () => {
    setCheckedTasks((prev) => {
      const next = { ...prev };
      delete next[companyCheckKey];
      activeAssignment.groupMasters.forEach((row) => {
        delete next[`${activeAssignment.id}::${row.subGroup}`];
      });
      return next;
    });
  };

  return (
    <div data-testid="session5-assignment-view" className="space-y-5">
      {/* Compact Header & Progress Tracker */}
      <header className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-xl sm:text-2xl">
            Company &amp; Group Creation Assignment
          </h2>
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs sm:text-sm text-slate-600 mt-1"
          >
            {isMarathi
              ? 'खाली दिलेली Company Tally Prime मध्ये create करा आणि त्यामध्ये दिलेले सर्व Accounting Sub-Groups योग्य Primary Group च्या खाली तयार करा.'
              : 'Create the company below in Tally Prime and create all listed Accounting Sub-Groups under their specified Primary Groups.'}
          </p>
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[0.8125rem] bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-1.5">
            <span className="text-slate-500">Lab Checklist:</span>
            <strong className="font-mono tabular-nums font-semibold text-[#0B63CE]">
              {completedTasksInActive}/{totalTasksInActive}
            </strong>
          </div>
          {completedTasksInActive > 0 && (
            <button
              type="button"
              onClick={handleResetActive}
              aria-label="Reset checklist for current assignment"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* Assignment Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Practical lab assignments"
        className="no-print flex flex-wrap items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] p-1"
      >
        {SESSION_05_ASSIGNMENTS.map((assign) => {
          const isActive = assign.id === activeAssignment.id;
          return (
            <button
              key={assign.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveAssignmentId(assign.id)}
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

      {/* Part 1: Company Information Table */}
      <section aria-label="Company Information" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#0B63CE] shrink-0" aria-hidden="true" />
            <h3 className="font-display font-bold text-base sm:text-lg text-[#0F2942]">
              Company Information
            </h3>
            <span className="text-xs text-slate-500">· {activeAssignment.businessType}</span>
          </div>

          <button
            type="button"
            onClick={() => toggleTask(companyCheckKey)}
            aria-pressed={isCompanyChecked}
            className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-semibold transition-colors cursor-pointer ${
              isCompanyChecked
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-4 h-4 rounded-xs border inline-flex items-center justify-center ${
                isCompanyChecked
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-300 text-transparent'
              }`}
            >
              <Check className="w-3 h-3 stroke-[2.5]" />
            </span>
            <span>{isCompanyChecked ? 'Company Created' : 'Mark Company Created'}</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className={`w-full border-collapse text-left ${scaleSpec.bodyClass}`}>
            <thead>
              <tr className="bg-[#0F2942] text-white text-xs sm:text-sm">
                <th className="py-2.5 px-4 font-display font-semibold w-40 sm:w-52 border-r border-white/15">
                  Particulars
                </th>
                <th className="py-2.5 px-4 font-display font-semibold">Information</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeAssignment.companyInfo.map((row) => (
                <tr key={row.particulars} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-4 font-semibold text-slate-700 bg-[#F8FAFC] border-r border-slate-200">
                    {row.particulars}
                  </td>
                  <td className="py-2.5 px-4 text-slate-900 font-medium">
                    {row.particulars === 'E-Mail' ? (
                      <span className="text-[#0B63CE] underline underline-offset-2">
                        {row.information}
                      </span>
                    ) : row.particulars === 'FY' || row.particulars === 'Contact' ? (
                      <span className="font-mono text-[0.92em]">{row.information}</span>
                    ) : (
                      row.information
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 2: Create Following Accounts Masters Table */}
      <section aria-label="Accounts masters to create" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-[#0B63CE] shrink-0" aria-hidden="true" />
            <h3 className="font-display font-bold text-base sm:text-lg text-[#0F2942]">
              Create following accounts masters in company data
            </h3>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            {activeAssignment.groupMasters.length} Sub-Groups to Create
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
                  Accounting Sub Group
                </th>
                <th className="py-2.5 px-4 font-display font-semibold">
                  Accounting Primary Group
                </th>
                <th className="no-print py-2.5 px-3 font-display font-semibold w-20 text-center border-l border-white/15">
                  Done
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeAssignment.groupMasters.map((row, idx) => {
                const taskKey = `${activeAssignment.id}::${row.subGroup}`;
                const isDone = Boolean(checkedTasks[taskKey]);
                return (
                  <tr
                    key={row.subGroup}
                    className={
                      isDone
                        ? 'bg-emerald-50/50 transition-colors'
                        : 'hover:bg-slate-50/80 transition-colors'
                    }
                  >
                    <td className="py-2 px-3 text-center font-mono tabular-nums text-xs text-slate-500 border-r border-slate-200">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="py-2 px-4 font-medium text-slate-900 border-r border-slate-200">
                      {row.subGroup}
                    </td>
                    <td className="py-2 px-4 text-slate-800">{row.primaryGroup}</td>
                    <td className="no-print py-2 px-3 text-center border-l border-slate-200">
                      <button
                        type="button"
                        onClick={() => toggleTask(taskKey)}
                        aria-label={`Mark ${row.subGroup} as created`}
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
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
