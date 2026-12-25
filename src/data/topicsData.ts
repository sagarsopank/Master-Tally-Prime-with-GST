/**
 * Course & Topic Data for Disha Computers — Tally Prime with GST
 *
 * HOW TO ADD NEW TOPICS / SESSIONS LATER:
 * 1. Add a new object to the `TOPICS_DATA` array below following the `Topic` interface.
 * 2. Each Topic has an `id`, `sessionNumber`, `title`, `estimatedMinutes`, `level`, and `subItems`.
 * 3. Use `type: 'notes'` and `type: 'assignment'` for standard textbook sessions, or add a dedicated
 *    interactive module type handled in `ContentViewer.tsx`. The Sidebar tree, progress tracker,
 *    and Footer Prev/Next pagination automatically include every sub-item.
 */

export type SubItemType =
  | 'notes'
  | 'session1-quiz'
  | 'assignment'
  | 'account-notes'
  | 'account-quiz'
  | 'types-notes'
  | 'types-quiz'
  | 'journal-studio'
  | 'groups-notes'
  | 'groups-quiz'
  | 'groups-assignment'
  | 'ledger-notes'
  | 'ledger-assignment'
  | 'voucher-notes'
  | 'voucher-quiz'
  | 'voucher-examples';

export interface NoteSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: {
    term?: string;
    detail: string;
  }[];
  example?: {
    title: string;
    description: string;
    rows?: { label: string; value: string }[];
  };
}

export interface PracticeQuestion {
  id: string;
  number: number;
  kind: 'short-answer' | 'multiple-choice';
  prompt: string;
  hint?: string;
  options?: string[];
  correctOptionIndex?: number;
  modelAnswer: string;
}

export interface TopicSubItem {
  id: string;
  code: string;
  title: string;
  type: SubItemType;
  /** Structured notes content (used when type === 'notes') */
  notes?: {
    subtitle: string;
    learningOutcome: string;
    intro: string;
    sections: NoteSection[];
    keyTakeaway: string;
  };
  /** Practice assignment content (used when type === 'assignment') */
  assignment?: {
    subtitle: string;
    instructions: string;
    questions: PracticeQuestion[];
  };
}

export interface Topic {
  id: string;
  sessionNumber: string;
  title: string;
  estimatedMinutes: number;
  level: string;
  subItems: TopicSubItem[];
}

export interface CourseMetadata {
  instituteName: string;
  courseTitle: string;
  courseCode: string;
  availableLanguages: {
    code: string;
    label: string;
    nativeLabel: string;
    available: boolean;
  }[];
}

export const COURSE_METADATA: CourseMetadata = {
  instituteName: 'Disha Computers',
  courseTitle: 'Tally Prime with GST',
  courseCode: 'DC-TPG-101',
  availableLanguages: [
    { code: 'en', label: 'English', nativeLabel: 'English', available: true },
    { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', available: true },
  ],
};

export const TOPICS_DATA: Topic[] = [
  {
    id: 'topic-01-what-is-accounting',
    sessionNumber: 'Session 01',
    title: 'What is Accounting',
    estimatedMinutes: 25,
    level: 'Foundation',
    subItems: [
      {
        id: 'topic-01-notes',
        code: '1.1',
        title: 'Study Notes',
        type: 'notes',
      },
      {
        id: 'topic-01-quiz',
        code: '1.2',
        title: 'Accounting Quiz (50 MCQs)',
        type: 'session1-quiz',
      },
    ],
  },
  {
    id: 'topic-02-what-is-account',
    sessionNumber: 'Session 02',
    title: 'What is an Account?',
    estimatedMinutes: 25,
    level: 'Foundation',
    subItems: [
      {
        id: 'topic-02-notes',
        code: '2.1',
        title: 'Study Notes',
        type: 'account-notes',
      },
      {
        id: 'topic-02-quiz',
        code: '2.2',
        title: 'Account Quiz (40 MCQs)',
        type: 'account-quiz',
      },
    ],
  },
  {
    id: 'topic-03-types-of-accounts',
    sessionNumber: 'Session 03',
    title: 'Types of Accounts & Golden Rules',
    estimatedMinutes: 30,
    level: 'Foundation',
    subItems: [
      {
        id: 'topic-03-notes',
        code: '3.1',
        title: 'Study Notes',
        type: 'types-notes',
      },
      {
        id: 'topic-03-quiz',
        code: '3.2',
        title: 'Ledger Quiz (40 Qs)',
        type: 'types-quiz',
      },
    ],
  },
  {
    id: 'topic-04-journal-entry-practice',
    sessionNumber: 'Session 04',
    title: 'Journal Entry Practice',
    estimatedMinutes: 60,
    level: 'Practical Lab',
    subItems: [
      {
        id: 'topic-04-studio',
        code: '4.1',
        title: 'Solver Studio (12 Cases)',
        type: 'journal-studio',
      },
    ],
  },
  {
    id: 'topic-05-tally-groups',
    sessionNumber: 'Session 05',
    title: 'Tally Prime Accounting Groups',
    estimatedMinutes: 40,
    level: 'Tally Core',
    subItems: [
      {
        id: 'topic-05-notes',
        code: '5.1',
        title: 'Study Notes',
        type: 'groups-notes',
      },
      {
        id: 'topic-05-quiz',
        code: '5.2',
        title: 'Groups Quiz (50 MCQs)',
        type: 'groups-quiz',
      },
      {
        id: 'topic-05-assignment',
        code: '5.3',
        title: 'Practical Assignment',
        type: 'groups-assignment',
      },
    ],
  },
  {
    id: 'topic-06-ledger-creation',
    sessionNumber: 'Session 06',
    title: 'Ledger Creation in Tally Prime',
    estimatedMinutes: 45,
    level: 'Tally Core',
    subItems: [
      {
        id: 'topic-06-notes',
        code: '6.1',
        title: 'Study Notes',
        type: 'ledger-notes',
      },
      {
        id: 'topic-06-assignment',
        code: '6.2',
        title: 'Practical Assignment',
        type: 'ledger-assignment',
      },
    ],
  },
  {
    id: 'topic-07-voucher-types',
    sessionNumber: 'Session 07',
    title: 'Tally Prime Voucher Types',
    estimatedMinutes: 45,
    level: 'Tally Core',
    subItems: [
      {
        id: 'topic-07-notes',
        code: '7.1',
        title: 'Study Notes',
        type: 'voucher-notes',
      },
      {
        id: 'topic-07-quiz',
        code: '7.2',
        title: 'Voucher Quiz (45 MCQs)',
        type: 'voucher-quiz',
      },
      {
        id: 'topic-07-examples',
        code: '7.3',
        title: 'Practical Examples (7 Cases)',
        type: 'voucher-examples',
      },
    ],
  },
];
