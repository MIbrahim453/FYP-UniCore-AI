/*
 * TEMPORARY MOCK DATA — Department Faculty Directory (Computer Science).
 * Used only for isolated UI development until the faculty roster API
 * contract is connected. Do not present as live institutional records.
 */

export const FACULTY_RANKS = ['Professor', 'Assoc. Professor', 'Asst. Professor', 'Lecturer'];

export const FACULTY_SHIFTS = ['Morning', 'Afternoon', 'Evening'];

export const FACULTY_SHIFT_OPTIONS = [
  'Morning (08:00 AM – 01:00 PM)',
  'Afternoon (01:00 PM – 06:00 PM)',
  'Evening (06:00 PM – 09:30 PM)',
];

export const FACULTY_ASSIGNMENT_STATUSES = ['Active', 'On Leave', 'Sabbatical', 'Inactive'];

export const TEACHING_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const WORKLOAD_STATUS_TONES = {
  Optimal: 'success',
  Overloaded: 'warning',
  Available: 'primary',
};

export const MOCK_DEPARTMENT_FACULTY = [
  {
    id: 'fm-1',
    name: 'Dr. Alan Mercer',
    email: 'a.mercer@northbridge.edu',
    rank: 'Professor',
    specialization: 'Compiler Design',
    fullSpecialization: 'Compiler Design & Operating Systems',
    currentLoad: 12,
    maxLoad: 15,
    maxCourses: 4,
    assignmentStatus: 'Active',
    shift: 'Morning',
    shiftOption: 'Morning (08:00 AM – 01:00 PM)',
    shiftSummary: 'Morning (08:00 – 13:00)',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu'],
    status: 'Optimal',
    assignedCourses: [
      { id: 'ac-1', name: 'CS-301 · Operating Systems (Sec A)', schedule: 'Mon/Wed 09:30 AM', credits: 4, students: 84 },
      { id: 'ac-2', name: 'CS-301 · Operating Systems (Sec B)', schedule: 'Tue/Thu 09:30 AM', credits: 4, students: 80 },
      { id: 'ac-3', name: 'CS-440 · Compiler Construction', schedule: 'Tue/Thu 11:30 AM', credits: 4, students: 56 },
    ],
    activities: [
      {
        id: 'fma-1',
        tone: 'success',
        text: 'Submitted final grades for CS-301 (164 students).',
        time: 'Today, 10:05 AM',
      },
      {
        id: 'fma-2',
        tone: 'primary',
        text: 'Updated Spring 2027 shift preference to Morning.',
        time: 'Dec 04, 2026',
      },
    ],
  },
  {
    id: 'fm-2',
    name: 'Dr. Nadia Farouk',
    email: 'n.farouk@northbridge.edu',
    rank: 'Assoc. Professor',
    specialization: 'Network Security',
    fullSpecialization: 'Network Security & Applied Cryptography',
    currentLoad: 16,
    maxLoad: 15,
    maxCourses: 4,
    assignmentStatus: 'Active',
    shift: 'Afternoon',
    shiftOption: 'Afternoon (01:00 PM – 06:00 PM)',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    status: 'Overloaded',
  },
  {
    id: 'fm-3',
    name: "Prof. Liam O'Connor",
    email: 'l.oconnor@northbridge.edu',
    rank: 'Asst. Professor',
    specialization: 'Human-AI Interaction',
    fullSpecialization: 'Human-AI Interaction & Intelligent Interfaces',
    currentLoad: 9,
    maxLoad: 15,
    maxCourses: 3,
    assignmentStatus: 'Active',
    shift: 'Morning',
    shiftOption: 'Morning (08:00 AM – 01:00 PM)',
    availableDays: ['Mon', 'Wed', 'Fri'],
    status: 'Available',
  },
];
