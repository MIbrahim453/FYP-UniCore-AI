/*
 * TEMPORARY MOCK DATA — Department Timetable Management (Computer Science).
 * Used only for isolated UI development until the timetable API contract
 * is connected. Do not present as live institutional timetable data.
 */

export const MOCK_TIMETABLE_DIRECTORY = [
  {
    id: 'tt-bs-cs-5a',
    programSection: 'BS Computer Science · Section A',
    program: 'BS Computer Science',
    code: 'BS-CS-5A',
    session: 'Fall 2026',
    semester: 'Sem 5',
    sessionSem: 'Fall 2026 · Sem 5',
    shift: 'Morning',
    coursesSlots: '5 Courses · 15 Slots',
    status: '2 Conflicts',
    statusKey: 'Conflicts',
    statusTone: 'danger',
  },
  {
    id: 'tt-bs-cs-3b',
    programSection: 'BS Computer Science · Section B',
    program: 'BS Computer Science',
    code: 'BS-CS-3B',
    session: 'Fall 2026',
    semester: 'Sem 3',
    sessionSem: 'Fall 2026 · Sem 3',
    shift: 'Morning',
    coursesSlots: '5 Courses · 15 Slots',
    status: 'Published',
    statusKey: 'Published',
    statusTone: 'success',
  },
  {
    id: 'tt-ms-ds-1a',
    programSection: 'MS Data Science · Section A',
    program: 'MS Data Science',
    code: 'MS-DS-1A',
    session: 'Fall 2026',
    semester: 'Sem 1',
    sessionSem: 'Fall 2026 · Sem 1',
    shift: 'Evening',
    coursesSlots: '4 Courses · 12 Slots',
    status: 'Draft',
    statusKey: 'Draft',
    statusTone: 'warning',
  },
];

export const MOCK_BUILDER_PALETTE = [
  {
    id: 'pal-cs301',
    label: 'CS-301 · Dr. Mercer · Room 304',
    title: 'CS-301 · Compiler',
    meta: 'Dr. A. Mercer · Rm 304',
    color: 'primary',
  },
  {
    id: 'pal-cs330',
    label: 'CS-330 · Dr. Chen · CS-Lab 2',
    title: 'CS-330 · OS',
    meta: 'Dr. S. Chen · Lab 2',
    color: 'ai',
  },
  {
    id: 'pal-cs322',
    label: "CS-322 · Prof. O'Connor · Hall A",
    title: 'CS-322 · Human-AI',
    meta: "Prof. O'Connor · Hall A",
    color: 'success',
  },
];

export const BUILDER_DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
export const BUILDER_SLOTS = ['08:30–10:00', '10:15–11:45'];

export const INITIAL_BUILDER_GRID = {
  '08:30–10:00': {
    MONDAY: { title: 'CS-301 · Compiler', meta: 'Dr. A. Mercer · Rm 304', color: 'primary' },
    TUESDAY: { title: 'CS-330 · OS', meta: 'Dr. S. Chen · Lab 2', color: 'ai' },
    WEDNESDAY: { title: 'CS-301 · Compiler', meta: 'Dr. A. Mercer · Rm 304', color: 'primary' },
    THURSDAY: { title: 'Conflict: CS-301', meta: 'Dr. Mercer double-booked', color: 'conflict' },
    FRIDAY: null,
  },
  '10:15–11:45': {
    MONDAY: { title: 'CS-322 · Human-AI', meta: "Prof. O'Connor · Hall A", color: 'success' },
    TUESDAY: { title: 'Conflict: Rm 304', meta: 'CS-301 Lab vs CS-204', color: 'conflict' },
    WEDNESDAY: { title: 'CS-322 · Human-AI', meta: "Prof. O'Connor · Hall A", color: 'success' },
    THURSDAY: { title: 'CS-330 · OS Lab', meta: 'Dr. S. Chen · Lab 2', color: 'ai' },
    FRIDAY: null,
  },
};

export const MOCK_LECTURER_AVAILABILITY = [
  {
    id: 'la-1',
    lecturer: 'Dr. Alan Mercer',
    shiftPreference: 'Morning (08:00–13:00)',
    availableWindows: 'Mon, Tue, Wed, Thu',
    commitments: 'CS-212 (Thu 08:30–10:00)',
  },
  {
    id: 'la-2',
    lecturer: 'Dr. Sofia Chen',
    shiftPreference: 'Morning / Afternoon',
    availableWindows: 'Mon–Fri (09:00–17:00)',
    commitments: 'CS-220 (Mon 14:00–15:30)',
  },
  {
    id: 'la-3',
    lecturer: "Prof. Liam O'Connor",
    shiftPreference: 'Afternoon (12:00–18:00)',
    availableWindows: 'Tue, Wed, Thu, Fri',
    commitments: 'CS-105 (Tue 14:00–15:30)',
  },
];

export const MOCK_ROOM_AVAILABILITY = [
  {
    id: 'ra-1',
    room: 'Room 304 (Lecture)',
    capacity: '50 Seats',
    bookedSlots: 'Mon/Wed 08:30, Tue 10:15 (Conflict)',
    status: '1 Overlap',
    statusTone: 'warning',
  },
  {
    id: 'ra-2',
    room: 'Room 308 (Lecture)',
    capacity: '45 Seats',
    bookedSlots: 'Free Tue 10:15–11:45',
    status: 'Available',
    statusTone: 'success',
  },
  {
    id: 'ra-3',
    room: 'CS-Lab 2 (Computing)',
    capacity: '40 Workstations',
    bookedSlots: 'Tue 08:30, Thu 10:15',
    status: 'Available',
    statusTone: 'success',
  },
];

export const MOCK_TIMETABLE_CONFLICTS = [
  {
    id: 'cnf-204',
    code: 'CNF-204',
    severity: 'critical',
    category: 'Room Double-Booking',
    resourceChip: 'Classroom: Room 304 (45 seats)',
    title: 'Room 304 · Tuesday 10:15–11:45',
    summary: 'CS-301 (BS-CS-5A) overlaps with CS-204 (BS-CS-3A) in Room 304.',
    suggestedAlternative: 'Suggested Alternative: Reassign CS-301 to Room 308 (45 seats, free Tue 10:15–11:45).',
    explanationParts: {
      before: 'Two active Morning Shift courses are scheduled concurrently in ',
      bold1: 'Room 304',
      mid1: ' on ',
      bold2: 'Tuesday 10:15–11:45',
      mid2: ': ',
      bold3: 'CS-301 (Compiler Construction)',
      mid3: ' taught by Dr. Alan Mercer and ',
      bold4: 'CS-204 (Data Structures)',
      after: ' taught by Prof. Nadia Vance.',
    },
    affectedEntries: [
      { course: 'CS-301 · Compiler Construction', section: 'BS-CS-5A (38)', lecturer: 'Dr. Alan Mercer', slot: 'Tue 10:15–11:45' },
      { course: 'CS-204 · Data Structures', section: 'BS-CS-3A (42)', lecturer: 'Prof. Nadia Vance', slot: 'Tue 10:15–11:45' },
    ],
    primaryLabel: 'Course to Reassign',
    primaryOptions: ['CS-301 · Compiler Construction (BS-CS-5A)', 'CS-204 · Data Structures (BS-CS-3A)'],
    alternativeLabel: 'Verified Alternative Classroom / Slot',
    alternativeOptions: [
      'Room 308 (45 seats) · Keep Tue 10:15–11:45',
      'Lecture Hall B (70 seats) · Keep Tue 10:15–11:45',
    ],
    hint: 'Room 308 is adjacent to Room 304 and free every Tuesday 10:15–11:45.',
    clearedSummary: 'Reassigned CS-301 to Room 308 for Tue 10:15–11:45. Verified clear for BS-CS-5A.',
  },
  {
    id: 'cnf-209',
    code: 'CNF-209',
    severity: 'critical',
    category: 'Lecturer Overlap',
    resourceChip: 'Lecturer: Dr. Alan Mercer',
    title: 'Dr. Alan Mercer · Thursday 08:30–10:00',
    summary: 'Assigned to both CS-301 (BS-CS-5A) and CS-212 (BS-CS-3B) in the same slot.',
    suggestedAlternative: 'Suggested Alternative: Move CS-301 to Friday 08:30–10:00 (Dr. Mercer & Room 304 free).',
    explanationParts: {
      before: '',
      bold1: 'Dr. Alan Mercer',
      mid1: ' is assigned to teach both ',
      bold2: 'CS-301 (BS-CS-5A)',
      mid2: ' in Room 304 and ',
      bold3: 'CS-212 (Automata Theory, BS-CS-3B)',
      mid3: ' in Room 202 during the same ',
      bold4: 'Thursday 08:30–10:00',
      after: ' slot.',
    },
    affectedEntries: [
      { course: 'CS-301 · Compiler Construction', section: 'BS-CS-5A (38)', lecturer: 'Dr. Alan Mercer', slot: 'Thu 08:30–10:00', dangerLecturer: true },
      { course: 'CS-212 · Automata Theory', section: 'BS-CS-3B (40)', lecturer: 'Dr. Alan Mercer', slot: 'Thu 08:30–10:00', dangerLecturer: true },
    ],
    primaryLabel: 'Course to Reschedule',
    primaryOptions: ['CS-301 · Compiler Construction (BS-CS-5A)', 'CS-212 · Automata Theory (BS-CS-3B)'],
    alternativeLabel: 'Alternative Available Time Slot',
    alternativeOptions: [
      'Fri 08:30–10:00 · Dr. Mercer & Room 304 Free',
      'Fri 10:15–11:45 · Dr. Mercer & Room 308 Free',
    ],
    hint: "Friday 08:30–10:00 matches Dr. Mercer's Morning Shift preference with zero section clashes.",
    clearedSummary: 'Moved CS-301 to Fri 08:30–10:00 in Room 304. Verified clear for Dr. Alan Mercer.',
  },
  {
    id: 'wrn-112',
    code: 'WRN-112',
    severity: 'warning',
    category: 'Tight Transition',
    resourceChip: 'Lecturer: Dr. Sofia Chen',
    title: 'Dr. Sofia Chen · Monday 11:45–12:00',
    advisoryText:
      'Dr. Sofia Chen finishes CS-330 Lab (OS Lab) in CS-Lab 2 at 11:45 and starts CS-415 (Distributed Systems) in Building B Room 105 at 12:00 (15-minute cross-campus walk).',
    adjustmentOptions: [
      'Relocate CS-415 to CS Block Room 305 (50 seats)',
      'Keep current room and acknowledge 15-min transition',
    ],
    clearedSummary: 'Relocated CS-415 to CS Block Room 305 to eliminate cross-campus transition.',
  },
  {
    id: 'cnf-198',
    code: 'CNF-198',
    severity: 'resolved',
    category: 'Section Overlap',
    title: 'CS-322 Human-AI Interaction · Mon/Wed 10:15–11:45',
    clearedSummary:
      "Moved from Tue 10:15–11:45 to Mon/Wed 10:15–11:45 in Lecture Hall A (Prof. Liam O'Connor). Verified clear for BS-CS-5A.",
  },
];

export const MOCK_TIMETABLE_VERSIONS = [
  {
    id: 'v1.2',
    version: 'v1.2 (Ready)',
    timestamp: 'Dec 11, 2026 · 10:02 AM',
    updatedBy: 'Dr. Elena Rostova',
    summary: 'Resolved Room 304 & Dr. Mercer conflicts',
  },
  {
    id: 'v1.1',
    version: 'v1.1 (Draft)',
    timestamp: 'Dec 10, 2026 · 04:15 PM',
    updatedBy: 'Dr. Elena Rostova',
    summary: 'Imported AI Course Allocation assignments',
  },
];
