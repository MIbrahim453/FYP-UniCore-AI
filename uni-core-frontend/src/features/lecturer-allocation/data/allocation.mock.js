/*
 * TEMPORARY MOCK DATA — AI Course Allocation Workflow (Computer Science).
 * Used only for isolated UI development until the AI allocation API contract
 * is connected. Recommendations are advisory only; Chairperson retains final authority.
 */

export const ALLOCATION_STEPS = [
  { number: 1, label: 'Academic Context' },
  { number: 2, label: 'Lecturer Capacity' },
  { number: 3, label: 'AI Recommendations' },
  { number: 4, label: 'Review Allocations' },
  { number: 5, label: 'Confirm Allocation' },
];

export const ALLOCATION_SESSIONS = ['Fall 2026 (Active)', 'Spring 2027 (Draft)'];
export const ALLOCATION_SEMESTERS = ['Semester 5', 'Semester 3', 'Semester 6', 'Semester 7'];
export const ALLOCATION_PROGRAMS = [
  'BS Computer Science (BS-CS)',
  'MS Data Science (MS-DS)',
  'MS Cybersecurity (MS-CY)',
];

export const MOCK_UNASSIGNED_COURSES = [
  {
    id: 'cs-301',
    code: 'CS-301',
    name: 'CS-301 · Compiler Construction',
    shortLabel: 'CS-301 · Compiler Construction (3 Cr)',
    creditHours: 3,
    creditDisplay: '3 Cr Hrs (2+1)',
    type: 'Core',
    classification: 'Major',
    status: 'Unassigned',
  },
  {
    id: 'cs-314',
    code: 'CS-314',
    name: 'CS-314 · Network Security',
    shortLabel: 'CS-314 · Network Security (3 Cr)',
    creditHours: 3,
    creditDisplay: '3 Cr Hrs (3+0)',
    type: 'Core',
    classification: 'Major',
    status: 'Unassigned',
  },
  {
    id: 'cs-330',
    code: 'CS-330',
    name: 'CS-330 · Operating Systems',
    shortLabel: 'CS-330 · Operating Systems (3 Cr)',
    creditHours: 3,
    creditDisplay: '3 Cr Hrs (2+1)',
    type: 'Core',
    classification: 'Major',
    status: 'Unassigned',
  },
  {
    id: 'cs-322',
    code: 'CS-322',
    name: 'CS-322 · Human-AI Interaction',
    shortLabel: 'CS-322 · Human-AI Interaction (3 Cr)',
    creditHours: 3,
    creditDisplay: '3 Cr Hrs (3+0)',
    type: 'Elective',
    classification: 'Minor',
    status: 'Unassigned',
  },
];

export const MOCK_LECTURER_CAPACITY = [
  {
    id: 'lec-mercer',
    name: 'Dr. Alan Mercer',
    expertise: 'Compiler Design, Automata',
    approvedMax: 15,
    currentLoad: 9,
    currentCoursesCount: 3,
    currentCoursesList: 'CS-204, CS-212, CS-101',
    days: 'Mon–Thu',
    shiftStatus: 'Morning Approved',
  },
  {
    id: 'lec-chen',
    name: 'Dr. Sofia Chen',
    expertise: 'Operating Systems, Distributed Systems',
    approvedMax: 12,
    currentLoad: 6,
    currentCoursesCount: 2,
    currentCoursesList: 'CS-220, CS-415',
    days: 'Mon–Fri',
    shiftStatus: 'Morning / Afternoon',
  },
  {
    id: 'lec-oconnor',
    name: "Prof. Liam O'Connor",
    expertise: 'Human-AI Interaction, UX',
    approvedMax: 12,
    currentLoad: 6,
    currentCoursesCount: 2,
    currentCoursesList: 'CS-105, CS-240',
    days: 'Tue–Fri',
    shiftStatus: 'Afternoon Approved',
  },
  {
    id: 'lec-farouk',
    name: 'Dr. Nadia Farouk',
    expertise: 'Network Security, Cryptography',
    approvedMax: 15,
    currentLoad: 15,
    currentCoursesCount: 5,
    currentCoursesList: 'CS-401, CY-502, CY-510 +2',
    days: 'Mon–Fri',
    shiftStatus: 'Afternoon Approved',
  },
];

export const MOCK_COURSE_RECOMMENDATIONS = {
  'cs-301': {
    candidates: [
      {
        id: 'lec-mercer',
        rankBadge: 'Rank #1 · Top Match',
        rankTone: 'ai',
        name: 'Dr. Alan Mercer',
        roleLine: 'Professor · Compiler Design & Automata',
        expertise: 'Exact Subject Match',
        shiftAvailability: 'Morning · Mon–Thu',
        workloadAfter: '12 / 15 Cr Hrs (80%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Explanation of Recommendation',
        rationaleTone: 'ai',
        rationale:
          'Primary specialist in Compiler Design with 95.4% prior pass rate in CS-301; Morning shift aligns with Semester 5 core schedule without exceeding 15 Cr Hr cap.',
      },
      {
        id: 'lec-chen',
        rankBadge: 'Rank #2 · Alternative',
        rankTone: 'primary',
        name: 'Dr. Sofia Chen',
        roleLine: 'Assoc. Professor · Operating & Distributed Systems',
        expertise: 'Adjacent Systems',
        shiftAvailability: 'Morning / Afternoon',
        workloadAfter: '9 / 12 Cr Hrs (75%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Advisory & Conflict Check',
        rationaleTone: 'warning',
        rationale:
          'Adjacent expertise only (Systems/OS); better suited as primary recommendation for CS-330 Operating Systems.',
      },
    ],
    excluded: [
      {
        id: 'ex-1',
        lecturer: 'Dr. Nadia Farouk',
        status: 'Ineligible',
        statusTone: 'danger',
        reason: 'At Chairman-approved maximum capacity (15 / 15 Cr Hrs). Assigning CS-301 would violate capacity cap.',
      },
      {
        id: 'ex-2',
        lecturer: 'Dr. Tariq Raza',
        status: 'Unavailable',
        statusTone: 'warning',
        reason: 'Approved research sabbatical for Fall 2026; unavailable for classroom instruction.',
      },
    ],
  },
  'cs-314': {
    candidates: [
      {
        id: 'lec-chen',
        rankBadge: 'Rank #1 · Top Match',
        rankTone: 'ai',
        name: 'Dr. Sofia Chen',
        roleLine: 'Assoc. Professor · Operating & Distributed Systems',
        expertise: 'Strong Systems Security',
        shiftAvailability: 'Morning / Afternoon',
        workloadAfter: '9 / 12 Cr Hrs (75%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Explanation of Recommendation',
        rationaleTone: 'ai',
        rationale:
          'Qualified in distributed systems security with 6 credit hours remaining and flexible shift availability for Semester 5.',
      },
      {
        id: 'lec-mercer',
        rankBadge: 'Rank #2 · Alternative',
        rankTone: 'primary',
        name: 'Dr. Alan Mercer',
        roleLine: 'Professor · Compiler Design & Automata',
        expertise: 'Secondary Systems Match',
        shiftAvailability: 'Morning · Mon–Thu',
        workloadAfter: '12 / 15 Cr Hrs (80%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Advisory & Conflict Check',
        rationaleTone: 'warning',
        rationale:
          'Recommended primarily for CS-301 Compiler Construction; assigning both would reach 15 / 15 Cr Hrs.',
      },
    ],
    excluded: [
      {
        id: 'ex-1',
        lecturer: 'Dr. Nadia Farouk',
        status: 'Ineligible',
        statusTone: 'danger',
        reason: 'At Chairman-approved maximum capacity (15 / 15 Cr Hrs). Assigning CS-314 would violate capacity cap.',
      },
    ],
  },
  'cs-330': {
    candidates: [
      {
        id: 'lec-chen',
        rankBadge: 'Rank #1 · Top Match',
        rankTone: 'ai',
        name: 'Dr. Sofia Chen',
        roleLine: 'Assoc. Professor · Operating & Distributed Systems',
        expertise: 'Exact Subject Match',
        shiftAvailability: 'Morning / Afternoon',
        workloadAfter: '9 / 12 Cr Hrs (75%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Explanation of Recommendation',
        rationaleTone: 'ai',
        rationale:
          'Core Operating Systems specialist with 6 credit hours available and zero timetable conflicts across Morning or Afternoon shifts.',
      },
      {
        id: 'lec-oconnor',
        rankBadge: 'Rank #2 · Alternative',
        rankTone: 'primary',
        name: "Prof. Liam O'Connor",
        roleLine: 'Asst. Professor · Human-AI Interaction & UX',
        expertise: 'Adjacent Systems',
        shiftAvailability: 'Afternoon · Tue–Fri',
        workloadAfter: '9 / 12 Cr Hrs (75%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Advisory & Conflict Check',
        rationaleTone: 'warning',
        rationale:
          'Primary expertise is HCI; better aligned with CS-322 Human-AI Interaction.',
      },
    ],
    excluded: [
      {
        id: 'ex-1',
        lecturer: 'Dr. Nadia Farouk',
        status: 'Ineligible',
        statusTone: 'danger',
        reason: 'At Chairman-approved maximum capacity (15 / 15 Cr Hrs).',
      },
    ],
  },
  'cs-322': {
    candidates: [
      {
        id: 'lec-oconnor',
        rankBadge: 'Rank #1 · Top Match',
        rankTone: 'ai',
        name: "Prof. Liam O'Connor",
        roleLine: 'Asst. Professor · Human-AI Interaction & UX',
        expertise: 'Exact Subject Match',
        shiftAvailability: 'Afternoon · Tue–Fri',
        workloadAfter: '9 / 12 Cr Hrs (75%)',
        capacityEligibility: 'Eligible (6 Cr free)',
        rationaleTitle: 'Explanation of Recommendation',
        rationaleTone: 'ai',
        rationale:
          'Direct HCI and UX specialist with 6 credit hours available; matches approved Afternoon shift schedule.',
      },
    ],
    excluded: [
      {
        id: 'ex-1',
        lecturer: 'Dr. Tariq Raza',
        status: 'Unavailable',
        statusTone: 'warning',
        reason: 'Approved research sabbatical for Fall 2026; unavailable for classroom instruction.',
      },
    ],
  },
};
