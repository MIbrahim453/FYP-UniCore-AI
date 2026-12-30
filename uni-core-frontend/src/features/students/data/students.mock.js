/*
 * TEMPORARY MOCK DATA — Department Students Directory (Computer Science).
 * Used only for isolated UI development until the student roster API
 * contract is connected. Do not present as live institutional student records.
 */

export const CS_PROGRAMS = [
  'BS Computer Science',
  'MS Data Science',
  'MS Cybersecurity',
  'BS Software Engineering',
];

export const STUDENT_STANDINGS = ["Dean's List", 'Good Standing', 'Probation'];

export const STUDENT_SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
];

export const STUDENT_STATUS_OPTIONS = [
  "Active — Dean's List",
  'Active — Good Standing',
  'Probation',
  'On Leave',
];

export const DEPARTMENT_ADVISORS = [
  'Dr. Alan Mercer',
  'Dr. Nadia Farouk',
  "Prof. Liam O'Connor",
  'Dr. Elena Rostova',
];

export const STANDING_TONES = {
  "Dean's List": 'success',
  'Good Standing': 'primary',
  Probation: 'warning',
};

export const MOCK_DEPARTMENT_STUDENTS = [
  {
    id: 'stu-1',
    name: 'Maya Lin',
    rollId: 'CS-2024-0184',
    email: 'm.lin@northbridge.edu',
    phone: '+1 (555) 284-1940',
    program: 'BS Computer Science',
    programFull: 'BS Computer Science (Honors)',
    semester: 'Semester 5',
    semesterCreditsNote: 'Semester 5 (15 Credit Hours)',
    cohort: 'Fall 2024',
    cohortFull: 'Fall 2024 · Expected Spring 2028',
    advisor: 'Dr. Alan Mercer',
    academicStatus: "Active — Dean's List",
    dmcStatus: 'Verified through Semester 4',
    cgpa: '3.84',
    creditsEarned: 78,
    creditsRequired: 132,
    attendance: '94.2%',
    standing: "Dean's List",
    enrollmentSummary: '5 Courses · 15 Cr Hrs',
    enrolledCourses: [
      { id: 'ec-1', name: 'CS-301 · Compiler Construction', instructor: 'Dr. Alan Mercer', credits: 3, attendance: '96%', midterm: 'A', midtermTone: 'success' },
      { id: 'ec-2', name: 'CS-314 · Network Security', instructor: 'Dr. Nadia Farouk', credits: 3, attendance: '92%', midterm: 'A-', midtermTone: 'success' },
      { id: 'ec-3', name: 'CS-322 · Human-AI Interaction', instructor: "Prof. Liam O'Connor", credits: 3, attendance: '95%', midterm: 'B+', midtermTone: 'primary' },
    ],
    academicHistory: [
      { id: 'ah-1', term: 'Spring 2026 (Semester 4)', credits: '18 / 18', gpa: '3.91', standing: "Dean's List" },
      { id: 'ah-2', term: 'Fall 2025 (Semester 3)', credits: '16 / 16', gpa: '3.82', standing: "Dean's List" },
      { id: 'ah-3', term: 'Spring 2025 (Semester 2)', credits: '15 / 15', gpa: '3.76', standing: 'Good Standing' },
    ],
  },
  {
    id: 'stu-2',
    name: 'Tariq Al-Mansoor',
    rollId: 'DS-2025-0042',
    email: 't.mansoor@northbridge.edu',
    program: 'MS Data Science',
    semester: 'Semester 3',
    cgpa: '3.52',
    attendance: '89.5%',
    standing: 'Good Standing',
  },
  {
    id: 'stu-3',
    name: 'Jordan Alvarez',
    rollId: 'CS-2023-0319',
    email: 'j.alvarez@northbridge.edu',
    program: 'BS Computer Science',
    semester: 'Semester 7',
    cgpa: '1.94',
    attendance: '71.0%',
    standing: 'Probation',
  },
  {
    id: 'stu-4',
    name: 'Priya Nair',
    rollId: 'CY-2025-0108',
    email: 'p.nair@northbridge.edu',
    program: 'MS Cybersecurity',
    semester: 'Semester 2',
    cgpa: '3.68',
    attendance: '92.8%',
    standing: 'Good Standing',
  },
  {
    id: 'stu-5',
    name: 'Noah Lindqvist',
    rollId: 'CS-2024-0211',
    email: 'n.lindqvist@northbridge.edu',
    program: 'BS Computer Science',
    semester: 'Semester 5',
    cgpa: '3.76',
    attendance: '91.4%',
    standing: "Dean's List",
  },
  {
    id: 'stu-6',
    name: 'Aisha Okafor',
    rollId: 'SE-2025-0077',
    email: 'a.okafor@northbridge.edu',
    program: 'BS Software Engineering',
    semester: 'Semester 3',
    cgpa: '3.41',
    attendance: '88.0%',
    standing: 'Good Standing',
  },
  {
    id: 'stu-7',
    name: 'Daniel Park',
    rollId: 'DS-2024-0019',
    email: 'd.park@northbridge.edu',
    program: 'MS Data Science',
    semester: 'Semester 4',
    cgpa: '3.91',
    attendance: '96.5%',
    standing: "Dean's List",
  },
  {
    id: 'stu-8',
    name: 'Elena Morales',
    rollId: 'CY-2025-0134',
    email: 'e.morales@northbridge.edu',
    program: 'MS Cybersecurity',
    semester: 'Semester 2',
    cgpa: '2.18',
    attendance: '74.2%',
    standing: 'Probation',
  },
];
