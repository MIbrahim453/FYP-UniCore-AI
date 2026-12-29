/*
 * TEMPORARY MOCK DATA — Department Attendance Overview (Computer Science).
 * Used only for isolated UI development until the attendance API contract
 * is connected. Do not present as live institutional attendance records.
 */

export const ATTENDANCE_CLASS_STATUSES = ['Submitted', 'Pending', 'Upcoming'];

export const CLASS_STATUS_TONES = {
  Submitted: 'success',
  Pending: 'warning',
  Upcoming: 'primary',
};

export const MOCK_ATTENDANCE_OVERVIEW = {
  dateLabel: 'Friday, Dec 11, 2026',
  kpis: [
    { id: 'avg', label: 'Department Average', value: '88.6%', badge: { label: '+1.4%', tone: 'success' }, note: 'Across 18 active courses' },
    { id: 'today', label: "Today's Classes", value: '12', badge: { label: 'Scheduled', tone: 'primary' }, note: '9 Morning · 3 Evening' },
    { id: 'completion', label: 'Completion Status', value: '8 / 12', badge: { label: '2 Pending', tone: 'warning' }, note: '8 submitted · 2 upcoming' },
    { id: 'below', label: 'Below 75% Threshold', value: '14', badge: { label: 'Action', tone: 'danger' }, note: 'Students flagged for review', dangerValue: true },
  ],
  weeklyTrends: [
    { week: 'Wk 7', rate: 84, colorKey: 'series3' },
    { week: 'Wk 8', rate: 86, colorKey: 'series2' },
    { week: 'Wk 9', rate: 82, colorKey: 'warning' },
    { week: 'Wk 10', rate: 87, colorKey: 'series2' },
    { week: 'Wk 11', rate: 89, colorKey: 'series2' },
    { week: 'Wk 12', rate: 90, colorKey: 'success' },
  ],
  completionBreakdown: [
    { id: 'sub', label: 'Submitted & Locked', summary: '8 classes (67%)', percent: 67, barClass: 'bg-success' },
    { id: 'pend', label: 'Pending Submission', summary: '2 classes (17%)', percent: 17, barClass: 'bg-warning' },
    { id: 'up', label: 'Upcoming (Evening Shift)', summary: '2 classes (16%)', percent: 16, barClass: 'bg-primary' },
  ],
  todayClasses: [
    {
      id: 'tc-1',
      timeRoom: '08:30–10:00 · Room 304',
      course: 'CS-301 · Compiler Construction',
      section: 'BS-CS-5A',
      lecturer: 'Dr. Alan Mercer',
      presentTotal: '35 / 38 (92%)',
      status: 'Submitted',
      actionLabel: 'View Sheet',
    },
    {
      id: 'tc-2',
      timeRoom: '10:15–11:45 · Room 308',
      course: 'CS-204 · Data Structures',
      section: 'BS-CS-3A',
      lecturer: 'Prof. Nadia Vance',
      presentTotal: '— / 42',
      status: 'Pending',
      actionLabel: 'Mark Attendance',
    },
    {
      id: 'tc-3',
      timeRoom: '11:45–13:15 · CS-Lab 2',
      course: 'CS-330 · Operating Systems Lab',
      section: 'BS-CS-5B',
      lecturer: 'Dr. Sofia Chen',
      presentTotal: '— / 36',
      status: 'Pending',
      actionLabel: 'Mark Attendance',
    },
    {
      id: 'tc-4',
      timeRoom: '15:30–17:00 · Lecture Hall A',
      course: 'CS-415 · Distributed Systems',
      section: 'BS-CS-7A',
      lecturer: 'Dr. Sofia Chen',
      presentTotal: '— / 34',
      status: 'Upcoming',
      actionLabel: 'Prepare Roster',
    },
  ],
  courseAttendance: [
    { id: 'ca-1', course: 'CS-301 · Compiler Construction', section: 'BS-CS · Sem 5A', sessions: 24, avg: '91.2%', below75: 2, standing: 'Healthy', tone: 'success' },
    { id: 'ca-2', course: 'CS-204 · Data Structures', section: 'BS-CS · Sem 3A', sessions: 26, avg: '87.4%', below75: 4, standing: 'Healthy', tone: 'success' },
    { id: 'ca-3', course: 'CS-212 · Automata Theory', section: 'BS-CS · Sem 3B', sessions: 22, avg: '78.9%', below75: 6, standing: 'Monitor', tone: 'warning', warnAvg: true },
    { id: 'ca-4', course: 'CS-322 · Human-AI Interaction', section: 'BS-CS · Sem 5A', sessions: 24, avg: '93.0%', below75: 1, standing: 'Healthy', tone: 'success' },
  ],
};

export const ROSTER_COURSES = [
  { id: 'cs-204', label: 'CS-204 · Data Structures (Prof. Nadia Vance)', shortLabel: 'CS-204 · Data Structures', lecturer: 'Prof. Nadia Vance' },
  { id: 'cs-301', label: 'CS-301 · Compiler Construction (Dr. Alan Mercer)', shortLabel: 'CS-301 · Compiler Construction', lecturer: 'Dr. Alan Mercer' },
  { id: 'cs-330', label: 'CS-330 · Operating Systems Lab (Dr. Sofia Chen)', shortLabel: 'CS-330 · Operating Systems Lab', lecturer: 'Dr. Sofia Chen' },
  { id: 'cs-415', label: 'CS-415 · Distributed Systems (Dr. Sofia Chen)', shortLabel: 'CS-415 · Distributed Systems', lecturer: 'Dr. Sofia Chen' },
];

export const ROSTER_SECTIONS = [
  { id: 'bs-cs-3a', label: 'BS-CS · Semester 3 · Section A (42 Students)', shortLabel: 'BS-CS · Sem 3A', enrolled: 42 },
  { id: 'bs-cs-5a', label: 'BS-CS · Semester 5 · Section A (38 Students)', shortLabel: 'BS-CS · Sem 5A', enrolled: 38 },
  { id: 'bs-cs-5b', label: 'BS-CS · Semester 5 · Section B (36 Students)', shortLabel: 'BS-CS · Sem 5B', enrolled: 36 },
  { id: 'bs-cs-7a', label: 'BS-CS · Semester 7 · Section A (34 Students)', shortLabel: 'BS-CS · Sem 7A', enrolled: 34 },
];

export const MOCK_ROSTER_STUDENTS = [
  { id: 'st-1', rollNo: 'CS-2024-001', name: 'Aarav Patel', termRate: 94, initialStatus: 'Present' },
  { id: 'st-2', rollNo: 'CS-2024-004', name: 'Beatrice Lin', termRate: 96, initialStatus: 'Present' },
  { id: 'st-3', rollNo: 'CS-2024-007', name: 'Caleb Okafor', termRate: 72, initialStatus: 'Absent' },
  { id: 'st-4', rollNo: 'CS-2024-011', name: 'Dina Al-Mansoor', termRate: 88, initialStatus: 'Late' },
  { id: 'st-5', rollNo: 'CS-2024-014', name: 'Ethan Nakamura', termRate: 91, initialStatus: 'Present' },
  { id: 'st-6', rollNo: 'CS-2024-018', name: 'Fatima Zahra', termRate: 89, initialStatus: 'Present' },
  { id: 'st-7', rollNo: 'CS-2024-022', name: 'Gabriel Silva', termRate: 83, initialStatus: 'Present' },
  { id: 'st-8', rollNo: 'CS-2024-025', name: 'Hannah Kowalski', termRate: 92, initialStatus: 'Present' },
];

export const MOCK_SUBMISSION_SUMMARY = {
  course: 'CS-204 · Data Structures',
  section: 'BS-CS · Sem 3A',
  sectionCode: 'BS-CS-3A',
  courseCode: 'CS-204',
  classDate: 'Dec 11, 2026 (10:15)',
  dateShort: 'Dec 11, 2026',
  lecturer: 'Prof. Nadia Vance',
  enrolled: 42,
  present: 37,
  absent: 3,
  late: 2,
};

export const MOCK_STUDENT_ATTENDANCE_REPORTS = [
  {
    id: 'sr-1',
    rollNo: 'CS-2024-001',
    studentName: 'Aarav Patel',
    course: 'CS-204 · Data Structures',
    attended: 24,
    held: 26,
    rate: 92.3,
    eligibility: 'Eligible',
  },
  {
    id: 'sr-2',
    rollNo: 'CS-2024-007',
    studentName: 'Caleb Okafor',
    course: 'CS-204 · Data Structures',
    attended: 18,
    held: 26,
    rate: 69.2,
    eligibility: 'Shortfall (<75%)',
  },
  {
    id: 'sr-3',
    rollNo: 'CS-2024-011',
    studentName: 'Dina Al-Mansoor',
    course: 'CS-301 · Compiler Construction',
    attended: 21,
    held: 24,
    rate: 87.5,
    eligibility: 'Eligible',
  },
  {
    id: 'sr-4',
    rollNo: 'CS-2024-019',
    studentName: 'Tariq Mahmood',
    course: 'CS-212 · Automata Theory',
    attended: 16,
    held: 22,
    rate: 72.7,
    eligibility: 'Shortfall (<75%)',
  },
];
