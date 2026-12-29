/*
 * TEMPORARY MOCK DATA — Department Results & Marks Entry (Computer Science).
 * Used only for isolated UI development until the results API contract
 * is connected. Do not present as live institutional grade records.
 */

export const MARKS_ENTRY_SESSIONS = ['Fall 2026 (Current)', 'Spring 2026'];
export const MARKS_ENTRY_SEMESTERS = ['Semester 3 (BS-CS-3A)', 'Semester 5 (BS-CS-5A)', 'Semester 7 (BS-CS-7A)'];
export const MARKS_ENTRY_COURSES = [
  'CS-204 · Data Structures',
  'CS-301 · Compiler Construction',
  'CS-322 · Human-AI Interaction',
  'CS-330 · Operating Systems',
];
export const MARKS_ENTRY_EXAM_TYPES = [
  { label: 'Midterm Examination (Max 100)', maxMarks: 100 },
  { label: 'Final Examination (Max 100)', maxMarks: 100 },
  { label: 'Lab Evaluation (Max 50)', maxMarks: 50 },
];

export const MOCK_MARKS_ROSTER = [
  { id: 'mk-1', rollNo: 'CS-2024-001', name: 'Aarav Patel', initialMarks: '88' },
  { id: 'mk-2', rollNo: 'CS-2024-004', name: 'Beatrice Lin', initialMarks: '94' },
  { id: 'mk-3', rollNo: 'CS-2024-007', name: 'Caleb Okafor', initialMarks: '44' },
  { id: 'mk-4', rollNo: 'CS-2024-011', name: 'Dina Al-Mansoor', initialMarks: '' },
  { id: 'mk-5', rollNo: 'CS-2024-014', name: 'Ethan Nakamura', initialMarks: '104' },
];

export const MOCK_RESULT_SUMMARY = {
  contextLabel: 'CS-204 · Data Structures · Midterm',
  kpis: [
    { id: 'total', label: 'Total Students', value: '42', valueClass: 'text-ink' },
    { id: 'passed', label: 'Passed', value: '37', valueClass: 'text-success', borderClass: 'border-success/70' },
    { id: 'failed', label: 'Failed', value: '5', valueClass: 'text-danger', borderClass: 'border-danger/70' },
    { id: 'avg', label: 'Average Marks', value: '76.4', valueClass: 'text-primary' },
    { id: 'high', label: 'Highest Marks', value: '96', valueClass: 'text-ink' },
    { id: 'low', label: 'Lowest Marks', value: '34', valueClass: 'text-ink' },
  ],
  grades: [
    { id: 'a', label: 'A (85–100)', count: 9, pct: 21, bar: 'bg-success' },
    { id: 'b', label: 'B (70–74)', count: 6, pct: 14, bar: 'bg-primary/60' },
    { id: 'am', label: 'A- (80–84)', count: 8, pct: 19, bar: 'bg-primary' },
    { id: 'c', label: 'C+ / C (50–69)', count: 4, pct: 10, bar: 'bg-warning' },
    { id: 'bp', label: 'B+ (75–79)', count: 10, pct: 24, bar: 'bg-primary' },
    { id: 'f', label: 'F (<50)', count: 5, pct: 12, bar: 'bg-danger', danger: true },
  ],
};

export const MOCK_REVIEW_QUEUE = [
  { id: 'rq-1', course: 'CS-204 · Midterm', by: 'Prof. Nadia Vance', status: 'Pending Chair Review', tone: 'warning' },
  { id: 'rq-2', course: 'CS-301 · Midterm', by: 'Dr. Alan Mercer', status: 'Forwarded to Dean', tone: 'primary' },
  { id: 'rq-3', course: 'CS-322 · Midterm', by: "Prof. Liam O'Connor", status: 'Published', tone: 'success' },
];

export const MOCK_REVIEW_HISTORY = [
  {
    id: 'h-1',
    author: 'Prof. Nadia Vance · Dec 11, 10:15',
    text: 'Submitted CS-204 Midterm marks (41/42 graded; 1 medical absence noted).',
  },
  {
    id: 'h-2',
    author: 'Dr. Elena Rostova · Dec 10, 16:40',
    text: 'Endorsed CS-301 Midterm results and forwarded to Dean & Controller of Examinations.',
  },
];

export const MOCK_STUDENT_RESULTS = {
  students: ['CS-2023-002 · Dina Al-Mansoor', 'CS-2023-009 · Lucas Fernandez'],
  semesters: ['Fall 2026 · Semester 5', 'Spring 2026 · Semester 4'],
  gpa: '3.72',
  cgpa: '3.68',
  publication: 'Partial (2/3)',
  courses: [
    { id: 'sc-1', course: 'CS-322 · Human-AI Interaction', credits: 3, marks: '89 / 100', grade: 'A', points: '4.00', status: 'Published', tone: 'success' },
    { id: 'sc-2', course: 'CS-301 · Compiler Construction', credits: 3, marks: '82 / 100', grade: 'A-', points: '3.70', status: 'Pending Dean Sign-off', tone: 'primary' },
    { id: 'sc-3', course: 'CS-330 · Operating Systems Lab', credits: 1, marks: '46 / 50', grade: 'A', points: '4.00', status: 'Published', tone: 'success' },
  ],
};
