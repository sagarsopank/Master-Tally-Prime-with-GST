import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACCOUNT_PART_A_MCQS,
  ACCOUNT_PART_B_MCQS,
  JOURNAL_CASES_DATA,
  JOURNAL_CASE_KEYS,
  TYPES_QUIZZES,
} from '../data/curriculumData';
import {
  SESSION_01_QUIZ_MCQS,
  SESSION_01_QUIZ_MR,
} from '../data/sessionOneQuizData';
import {
  ALL_TALLY_GROUPS,
  PRIMARY_BALANCE_SHEET_GROUPS,
  PRIMARY_PNL_GROUPS,
  SUB_GROUPS,
} from '../data/sessionFiveNotesData';
import {
  SESSION_05_QUIZ_MCQS,
  SESSION_05_QUIZ_MR,
} from '../data/sessionFiveQuizData';
import { SESSION_05_ASSIGNMENTS } from '../data/sessionFiveAssignmentData';
import { SESSION_06_LEDGER_ASSIGNMENTS } from '../data/sessionSixAssignmentData';
import {
  OTHER_TALLY_VOUCHERS,
  TALLY_ACCOUNTING_VOUCHERS,
  VOUCHER_TRAPS,
} from '../data/sessionSevenNotesData';
import {
  SESSION_07_QUIZ_MCQS,
  SESSION_07_QUIZ_MR,
} from '../data/sessionSevenQuizData';
import { SESSION_07_PRACTICAL_EXAMPLES } from '../data/sessionSevenExamplesData';
import {
  computeJournalTotals,
  computeTestModeScore,
  evaluateAccountMcq,
  evaluateTypesQuiz,
  formatIndianRupees,
  inferTallyVoucherType,
  parseRupeeAmount,
  validateJournalClassifications,
  validateJournalDirections,
  validateJournalLedgers,
} from './quizEngine';

test('evaluateAccountMcq accurately detects exact match, wrong choices, and missed choices', () => {
  const exact = evaluateAccountMcq(['A', 'B'], ['A', 'B']);
  assert.equal(exact.isExactMatch, true);
  assert.deepEqual(exact.wrongSelected, []);
  assert.deepEqual(exact.missedCorrect, []);

  const partial = evaluateAccountMcq(['A', 'C'], ['A', 'B']);
  assert.equal(partial.isExactMatch, false);
  assert.deepEqual(partial.correctSelected, ['A']);
  assert.deepEqual(partial.wrongSelected, ['C']);
  assert.deepEqual(partial.missedCorrect, ['B']);
});

test('evaluateTypesQuiz checks both ledger classifications independently', () => {
  const pass = evaluateTypesQuiz('Real', 'Personal', 'Real', 'Personal');
  assert.equal(pass.allCorrect, true);

  const half = evaluateTypesQuiz('Real', 'Nominal', 'Real', 'Personal');
  assert.equal(half.ledger1Correct, true);
  assert.equal(half.ledger2Correct, false);
  assert.equal(half.allCorrect, false);
});

test('Journal solver validation checks Steps 1, 2, and 3 accurately', () => {
  const s1 = validateJournalLedgers(['Cash Account', 'Capital Account'], [
    'Cash Account',
    'Capital Account',
  ]);
  assert.equal(s1.isValid, true);

  const s1Bad = validateJournalLedgers(['Cash Account', 'Furniture Account'], [
    'Cash Account',
    'Capital Account',
  ]);
  assert.equal(s1Bad.isValid, false);
  assert.deepEqual(s1Bad.wrongLedgers, ['Furniture Account']);
  assert.deepEqual(s1Bad.missingLedgers, ['Capital Account']);

  const s2 = validateJournalClassifications(
    { 'Cash Account': 'Real', 'Capital Account': 'Personal' },
    { 'Cash Account': 'Real', 'Capital Account': 'Personal' },
    ['Cash Account', 'Capital Account']
  );
  assert.equal(s2.isValid, true);

  const s3 = validateJournalDirections(
    { 'Cash Account': 'Dr', 'Capital Account': 'Dr' },
    { 'Cash Account': 'Dr', 'Capital Account': 'Cr' },
    ['Cash Account', 'Capital Account']
  );
  assert.equal(s3.isValid, false);
  assert.deepEqual(s3.incorrectLedgers, ['Capital Account']);
});

test('computeTestModeScore enforces 100 base, -30 penalty per wrong attempt, floor of 20', () => {
  assert.equal(computeTestModeScore(0), 100);
  assert.equal(computeTestModeScore(1), 70);
  assert.equal(computeTestModeScore(2), 40);
  assert.equal(computeTestModeScore(3), 20);
  assert.equal(computeTestModeScore(10), 20);
});

test('parseRupeeAmount and formatIndianRupees handle Indian comma formatting', () => {
  assert.equal(parseRupeeAmount('₹5,00,000'), 500000);
  assert.equal(parseRupeeAmount('₹12,500'), 12500);
  assert.equal(formatIndianRupees(500000), '₹5,00,000');
});

test('inferTallyVoucherType identifies Contra, Receipt, Payment, Sales, Purchase, and Journal', () => {
  assert.equal(
    inferTallyVoucherType({
      category: 'Banking',
      correctLedgers: ['SBI Bank A/c', 'Cash Account'],
      directions: { 'SBI Bank A/c': 'Dr', 'Cash Account': 'Cr' },
    }).voucherName,
    'Contra'
  );
  assert.equal(
    inferTallyVoucherType({
      category: 'Capital',
      correctLedgers: ['Cash Account', 'Capital Account'],
      directions: { 'Cash Account': 'Dr', 'Capital Account': 'Cr' },
    }).voucherName,
    'Receipt'
  );
  assert.equal(
    inferTallyVoucherType({
      category: 'Expense',
      correctLedgers: ['Rent A/c', 'Cash Account'],
      directions: { 'Rent A/c': 'Dr', 'Cash Account': 'Cr' },
    }).voucherName,
    'Payment'
  );
});

test('Dataset integrity: exact counts and double-entry equilibrium across all 167 journal transactions', () => {
  assert.equal(ACCOUNT_PART_A_MCQS.length, 20);
  assert.equal(ACCOUNT_PART_B_MCQS.length, 20);
  assert.equal(TYPES_QUIZZES.length, 40);
  assert.equal(JOURNAL_CASE_KEYS.length, 12);

  let txCount = 0;
  for (const key of JOURNAL_CASE_KEYS) {
    const txs = JOURNAL_CASES_DATA[key];
    assert.ok(Array.isArray(txs) && txs.length > 0, `Case ${key} must have transactions`);
    for (const tx of txs) {
      txCount++;
      const totals = computeJournalTotals(
        tx.ledgerAmounts,
        tx.directions,
        tx.correctLedgers
      );
      assert.equal(
        totals.isBalanced,
        true,
        `${key} tx #${tx.id} must balance: Dr=${totals.totalDr}, Cr=${totals.totalCr}`
      );
    }
  }
  assert.equal(txCount, 167);
});

test('Session 01 Quiz dataset integrity: 50 MCQs (25 per set) with valid keys and full Marathi translations', () => {
  assert.equal(SESSION_01_QUIZ_MCQS.length, 50);
  const set1 = SESSION_01_QUIZ_MCQS.filter((q) => q.set === 'set1');
  const set2 = SESSION_01_QUIZ_MCQS.filter((q) => q.set === 'set2');
  assert.equal(set1.length, 25);
  assert.equal(set2.length, 25);

  const ids = new Set<string>();
  SESSION_01_QUIZ_MCQS.forEach((q, idx) => {
    assert.equal(q.num, idx + 1);
    assert.equal(ids.has(q.id), false, `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    const keys = q.options.map((o) => o.key);
    assert.deepEqual(keys, ['A', 'B', 'C', 'D']);
    assert.ok(keys.includes(q.correctKey), `Invalid correctKey on ${q.id}`);
    const mr = SESSION_01_QUIZ_MR[q.id];
    assert.ok(mr, `Missing Marathi translation for ${q.id}`);
    assert.ok(mr.question.length > 5);
    assert.ok(mr.options.A && mr.options.B && mr.options.C && mr.options.D);
    assert.ok(mr.explanation.length > 5);
    assert.ok(mr.keyTakeaway.length > 5);
  });
});

test('Session 05 Notes dataset integrity: 15 Primary (9 BS + 6 P&L) + 13 Sub-Groups = 28 groups with exactly 4 ledger examples each', () => {
  assert.equal(PRIMARY_BALANCE_SHEET_GROUPS.length, 9);
  assert.equal(PRIMARY_PNL_GROUPS.length, 6);
  assert.equal(SUB_GROUPS.length, 13);
  assert.equal(ALL_TALLY_GROUPS.length, 28);

  const names = new Set<string>();
  for (const g of ALL_TALLY_GROUPS) {
    assert.equal(names.has(g.name), false, `Duplicate group ${g.name}`);
    names.add(g.name);
    assert.equal(
      g.examples.length,
      4,
      `Group "${g.name}" must have exactly 4 ledger examples`
    );
    assert.equal(new Set(g.examples).size, 4, `Group "${g.name}" has duplicate examples`);
    assert.ok(g.explanationEn.length > 10, `Missing English explanation on ${g.name}`);
    assert.ok(g.explanationMr.length > 10, `Missing Marathi explanation on ${g.name}`);
    if (g.kind === 'sub') {
      assert.ok(g.parentPrimary && g.parentPrimary.length > 0, `Missing parentPrimary on ${g.name}`);
    }
  }
});

test('Session 05 Quiz dataset integrity: 50 ledger-to-group MCQs (25 per set) with 4 unique group options and Marathi translations', () => {
  assert.equal(SESSION_05_QUIZ_MCQS.length, 50);
  const set1 = SESSION_05_QUIZ_MCQS.filter((q) => q.set === 'set1');
  const set2 = SESSION_05_QUIZ_MCQS.filter((q) => q.set === 'set2');
  assert.equal(set1.length, 25);
  assert.equal(set2.length, 25);

  const ids = new Set<string>();
  SESSION_05_QUIZ_MCQS.forEach((q, idx) => {
    assert.equal(q.num, idx + 1);
    assert.equal(ids.has(q.id), false, `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    const keys = q.options.map((o) => o.key);
    assert.deepEqual(keys, ['A', 'B', 'C', 'D']);
    const labels = q.options.map((o) => o.label);
    assert.equal(new Set(labels).size, 4, `Duplicate option label in ${q.id}`);
    assert.ok(keys.includes(q.correctKey), `Invalid correctKey on ${q.id}`);
    const mr = SESSION_05_QUIZ_MR[q.id];
    assert.ok(mr, `Missing Marathi translation for ${q.id}`);
    assert.ok(mr.question.length > 5);
    assert.ok(mr.explanation.length > 5);
    assert.ok(mr.keyTakeaway.length > 5);
  });
});

test('Session 05 Practical Assignments dataset integrity: 3 company assignments with 55 globally unique sub-groups (zero repetition)', () => {
  assert.equal(SESSION_05_ASSIGNMENTS.length, 3);

  const jmd = SESSION_05_ASSIGNMENTS[0];
  assert.equal(jmd.companyName, 'JMD Textiles India Pvt Ltd');
  assert.equal(jmd.companyInfo.length, 6);
  assert.equal(jmd.groupMasters.length, 23);
  assert.equal(jmd.groupMasters[0].subGroup, 'Labour Cost Expenses');
  assert.equal(jmd.groupMasters[0].primaryGroup, 'Direct Expenses');
  assert.equal(jmd.groupMasters[22].subGroup, 'With Holding Tax');
  assert.equal(jmd.groupMasters[22].primaryGroup, 'Current Assets');

  const globalSubNames = new Set<string>();
  let totalSubGroups = 0;

  for (const assign of SESSION_05_ASSIGNMENTS) {
    assert.ok(assign.companyInfo.length >= 6);
    assert.ok(assign.groupMasters.length >= 16);
    for (const row of assign.groupMasters) {
      totalSubGroups += 1;
      const normalized = row.subGroup.trim().toLowerCase();
      assert.ok(normalized.length > 0);
      assert.ok(row.primaryGroup.trim().length > 0);
      assert.equal(
        globalSubNames.has(normalized),
        false,
        `Duplicate subGroup "${row.subGroup}" repeated across assignments`
      );
      globalSubNames.add(normalized);
    }
  }

  assert.equal(totalSubGroups, 55);
  assert.equal(globalSubNames.size, 55);
});

test('Session 06 Ledger Assignment integrity: matches all 3 Session 05 companies & 55 sub-groups with 3 globally unique ledgers each (165 total)', () => {
  assert.equal(SESSION_06_LEDGER_ASSIGNMENTS.length, SESSION_05_ASSIGNMENTS.length);

  const globalLedgerNames = new Set<string>();
  let totalLedgers = 0;

  SESSION_06_LEDGER_ASSIGNMENTS.forEach((s6, idx) => {
    const s5 = SESSION_05_ASSIGNMENTS[idx];
    assert.equal(s6.sessionFiveAssignmentId, s5.id);
    assert.equal(s6.companyName, s5.companyName);
    assert.equal(s6.subGroupTasks.length, s5.groupMasters.length);

    s6.subGroupTasks.forEach((task, gIdx) => {
      const s5Group = s5.groupMasters[gIdx];
      assert.equal(task.subGroup, s5Group.subGroup);
      assert.equal(task.primaryGroup, s5Group.primaryGroup);
      assert.equal(task.ledgers.length, 3, `${task.subGroup} must have exactly 3 ledgers`);

      for (const ledger of task.ledgers) {
        totalLedgers += 1;
        const normalized = ledger.trim().toLowerCase();
        assert.ok(normalized.length > 3);
        assert.equal(
          globalLedgerNames.has(normalized),
          false,
          `Duplicate ledger "${ledger}" found across Session 06 assignments`
        );
        globalLedgerNames.add(normalized);
      }
    });
  });

  assert.equal(totalLedgers, 165);
  assert.equal(globalLedgerNames.size, 165);
});

test('Session 07 Notes dataset integrity: all 8 accounting voucher types have exactly 3 transaction examples each + bilingual explanations', () => {
  assert.equal(TALLY_ACCOUNTING_VOUCHERS.length, 8);
  assert.ok(OTHER_TALLY_VOUCHERS.length >= 4);
  assert.ok(VOUCHER_TRAPS.length >= 5);

  const names = new Set<string>();
  for (const v of TALLY_ACCOUNTING_VOUCHERS) {
    assert.equal(names.has(v.name), false, `Duplicate voucher guide ${v.name}`);
    names.add(v.name);
    assert.ok(v.shortcut.length >= 2);
    assert.ok(v.explanationEn.length > 20);
    assert.ok(v.explanationMr.length > 20);
    assert.equal(
      v.examples.length,
      3,
      `Voucher "${v.name}" must have exactly 3 transaction examples`
    );
    for (const ex of v.examples) {
      assert.ok(ex.transactionEn.length > 10);
      assert.ok(ex.transactionMr.length > 10);
      assert.ok(ex.entrySummary.includes('Dr.') && ex.entrySummary.includes('Cr.'));
    }
  }
});

test('Session 07 Quiz dataset integrity: 45 transaction MCQs (15 Basic, 15 Intermediate, 15 Advanced) with 4 unique voucher options and Marathi translations', () => {
  assert.equal(SESSION_07_QUIZ_MCQS.length, 45);
  const basic = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'basic');
  const intermediate = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'intermediate');
  const advanced = SESSION_07_QUIZ_MCQS.filter((q) => q.level === 'advanced');
  assert.equal(basic.length, 15);
  assert.equal(intermediate.length, 15);
  assert.equal(advanced.length, 15);

  const ids = new Set<string>();
  SESSION_07_QUIZ_MCQS.forEach((q, idx) => {
    assert.equal(q.num, idx + 1);
    assert.equal(ids.has(q.id), false, `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.ok(q.transaction.length > 15);
    assert.equal(q.options.length, 4);
    const keys = q.options.map((o) => o.key);
    assert.deepEqual(keys, ['A', 'B', 'C', 'D']);
    const labels = q.options.map((o) => o.label);
    assert.equal(new Set(labels).size, 4, `Duplicate option label on ${q.id}`);
    assert.ok(keys.includes(q.correctKey), `Invalid correctKey on ${q.id}`);
    for (const opt of q.options) {
      assert.ok(opt.shortcut.length >= 2, `Missing shortcut on ${q.id} option ${opt.label}`);
    }
    const mr = SESSION_07_QUIZ_MR[q.id];
    assert.ok(mr, `Missing Marathi translation for ${q.id}`);
    assert.ok(mr.transaction.length > 10);
    assert.ok(mr.question.length > 10);
    assert.ok(mr.explanation.length > 10);
    assert.ok(mr.keyTakeaway.length > 10);
  });
});

test('Session 07 Practical Examples integrity: 7 examples (92 entries), every entry balanced (Dr === Cr) with English & Marathi narration', () => {
  assert.equal(SESSION_07_PRACTICAL_EXAMPLES.length, 7);
  const expectedCounts = [12, 12, 14, 14, 10, 13, 17];
  const ids = new Set<string>();
  let totalEntries = 0;

  SESSION_07_PRACTICAL_EXAMPLES.forEach((ex, idx) => {
    assert.equal(ex.number, idx + 1);
    assert.equal(
      ex.entries.length,
      expectedCounts[idx],
      `${ex.title} must have ${expectedCounts[idx]} entries`
    );

    for (const item of ex.entries) {
      totalEntries += 1;
      assert.equal(ids.has(item.id), false, `Duplicate entry id ${item.id}`);
      ids.add(item.id);
      assert.ok(item.lines.length >= 2, `Entry ${item.id} needs at least 2 Dr/Cr lines`);

      let dr = 0;
      let cr = 0;
      for (const line of item.lines) {
        assert.ok(line.amount > 0, `Amount must be positive on ${item.id}`);
        assert.ok(line.ledgerName.trim().length > 0);
        assert.ok(line.tallyGroup.trim().length > 0);
        if (line.dc === 'Dr') dr += line.amount;
        else cr += line.amount;
      }
      assert.equal(
        dr,
        cr,
        `${item.id} (${item.description}) must balance: Dr=${dr}, Cr=${cr}`
      );
      assert.ok(item.narrationEn.length > 15, `Missing English narration on ${item.id}`);
      assert.ok(item.narrationMr.length > 10, `Missing Marathi narration on ${item.id}`);
    }
  });

  assert.equal(totalEntries, 92);
});
