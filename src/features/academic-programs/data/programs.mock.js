/*
 * TEMPORARY MOCK DATA — Academic Programs (Computer Science).
 * Used only for isolated UI development until the academic programs API
 * contract is connected. Do not present as live institutional records.
 */

export const DEGREE_TYPES = ['Bachelor of Science', 'Master of Science', 'Doctor of Philosophy'];

export const PROGRAM_DURATIONS = ['4 Years (8 Semesters)', '2 Years (4 Semesters)', '3–5 Years'];

export const PROGRAM_STATUSES = ['Active', 'Under Review', 'Inactive'];

export const PROGRAM_STATUS_TONES = {
  Active: 'success',
  'Under Review': 'warning',
  Inactive: 'neutral',
};

export const PROGRAM_COORDINATORS = [
  'Dr. Alan Mercer',
  'Dr. Nadia Farouk',
  "Prof. Liam O'Connor",
  'Dr. Elena Rostova',
];

export const MOCK_ACADEMIC_PROGRAMS = [
  {
    id: 'prog-1',
    name: 'BS Computer Science',
    code: 'BS-CS',
    credits: 132,
    degreeType: 'Bachelor of Science',
    duration: '4 Years (8 Semesters)',
    durationShort: '4 Years',
    durationNote: '(8 Sem)',
    department: 'Computer Science (DEPT-CS)',
    status: 'Active',
    enrolledStudents: 840,
    coordinator: 'Dr. Alan Mercer',
    minCgpa: '2.00 / 4.00',
    activeCoursesSummary: '38 Courses (26 Core · 12 Elective)',
    overview:
      'Four-year undergraduate honors curriculum covering algorithms, systems architecture, compiler design, artificial intelligence, and software engineering, aligned with departmental accreditation standards.',
    curriculumCourses: [
      { id: 'cc-1', code: 'CS-301', name: 'CS-301 · Compiler Construction', semester: 'Semester 5', type: 'Major · Core', credits: '3 (2+1)', status: 'Active' },
      { id: 'cc-2', code: 'CS-314', name: 'CS-314 · Network Security', semester: 'Semester 5', type: 'Major · Core', credits: '3 (3+0)', status: 'Active' },
      { id: 'cc-3', code: 'CS-322', name: 'CS-322 · Human-AI Interaction', semester: 'Semester 6', type: 'Major · Elective', credits: '3 (3+0)', status: 'Active' },
    ],
  },
  {
    id: 'prog-2',
    name: 'MS Data Science',
    code: 'MS-DS',
    credits: 36,
    degreeType: 'Master of Science',
    duration: '2 Years (4 Semesters)',
    durationShort: '2 Years',
    durationNote: '(4 Sem)',
    department: 'Computer Science (DEPT-CS)',
    status: 'Active',
    enrolledStudents: 210,
    coordinator: 'Dr. Nadia Farouk',
    minCgpa: '3.00 / 4.00',
    activeCoursesSummary: '14 Courses (8 Core · 6 Elective)',
    overview:
      'Graduate specialization in statistical learning, large-scale data engineering, and applied machine intelligence.',
    curriculumCourses: [],
  },
  {
    id: 'prog-3',
    name: 'MS Cybersecurity',
    code: 'MS-CY',
    credits: 36,
    degreeType: 'Master of Science',
    duration: '2 Years (4 Semesters)',
    durationShort: '2 Years',
    durationNote: '(4 Sem)',
    department: 'Computer Science (DEPT-CS)',
    status: 'Active',
    enrolledStudents: 150,
    coordinator: 'Dr. Nadia Farouk',
    minCgpa: '3.00 / 4.00',
    activeCoursesSummary: '12 Courses (7 Core · 5 Elective)',
    overview:
      'Advanced graduate degree focusing on network defense, applied cryptography, and secure systems engineering.',
    curriculumCourses: [],
  },
  {
    id: 'prog-4',
    name: 'PhD Computer Science',
    code: 'PhD-CS',
    credits: 54,
    degreeType: 'Doctor of Philosophy',
    duration: '3–5 Years',
    durationShort: '3–5 Years',
    durationNote: '',
    department: 'Computer Science (DEPT-CS)',
    status: 'Under Review',
    enrolledStudents: 40,
    coordinator: 'Dr. Elena Rostova',
    minCgpa: '3.25 / 4.00',
    activeCoursesSummary: '9 Doctoral Seminars & Dissertation',
    overview:
      'Doctoral research program advancing original scholarship in distributed computing, formal methods, and AI systems.',
    curriculumCourses: [],
  },
];
