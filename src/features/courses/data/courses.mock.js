/*
 * TEMPORARY MOCK DATA — Course Catalogue (Computer Science).
 * Used only for isolated UI development until the course catalogue API
 * contract is connected. Do not present as live institutional records.
 */

export const COURSE_TYPES = ['Core', 'Elective', 'Lab'];

export const COURSE_CLASSES = ['Major', 'Minor'];

export const COURSE_PROGRAMS = ['BS-CS', 'MS-CY', 'MS-DS', 'PhD-CS'];

export const COURSE_STATUS_TONES = {
  Active: 'success',
  Draft: 'warning',
  Archived: 'neutral',
};

export const MOCK_COURSE_CATALOGUE = [
  {
    id: 'course-cs301',
    code: 'CS-301',
    title: 'Compiler Construction',
    credits: '3 (2+1)',
    creditsSummary: '3 Credit Hours (2 Theory + 1 Lab)',
    type: 'Core',
    classification: 'Major',
    semester: 'Semester 5',
    program: 'BS-CS',
    status: 'Active',
    description:
      'Covers lexical analysis, context-free grammars, top-down and bottom-up parsing, syntax-directed translation, intermediate code generation, register allocation, and runtime code optimization.',
    programAssociations: 'BS Computer Science (Core), MS Data Science (Elective)',
    prerequisites: 'CS-204 Data Structures, CS-212 Automata Theory',
    lecturer: {
      id: 'fm-1',
      name: 'Dr. Alan Mercer',
      initials: 'AM',
      meta: 'Professor · Morning Shift',
    },
    enrollmentSeats: '42 / 45 Seats',
    history: [
      { id: 'ch-1', term: 'Fall 2025', lecturer: 'Dr. Alan Mercer', enrolled: 44, passRate: '95.4%', avgGrade: 'B+', gradeTone: 'success' },
      { id: 'ch-2', term: 'Fall 2024', lecturer: 'Dr. Alan Mercer', enrolled: 41, passRate: '92.7%', avgGrade: 'B', gradeTone: 'primary' },
    ],
  },
  {
    id: 'course-cs314',
    code: 'CS-314',
    title: 'Network Security',
    credits: '3 (3+0)',
    type: 'Core',
    classification: 'Major',
    semester: 'Semester 2',
    program: 'MS-CY',
    status: 'Active',
  },
  {
    id: 'course-cs322',
    code: 'CS-322',
    title: 'Human-AI Interaction',
    credits: '3 (3+0)',
    type: 'Elective',
    classification: 'Minor',
    semester: 'Semester 6',
    program: 'BS-CS',
    status: 'Active',
  },
  {
    id: 'course-ds512l',
    code: 'DS-512L',
    title: 'Applied Deep Learning Lab',
    credits: '1 (0+1)',
    type: 'Lab',
    classification: 'Major',
    semester: 'Semester 3',
    program: 'MS-DS',
    status: 'Draft',
  },
];
