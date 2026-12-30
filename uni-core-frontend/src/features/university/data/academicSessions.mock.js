/*
 * TEMPORARY MOCK DATA — Academic Sessions directory.
 * Used only for isolated UI development until the academic sessions API
 * contract is connected. Do not present as live institutional records.
 */

export const SESSION_STATUSES = ['Active', 'Inactive'];

export const SESSION_FORM_STATUS_OPTIONS = ['Inactive (Upcoming)', 'Active', 'Inactive (Archived)'];

export const DEFAULT_SEMESTERS = [
  { id: 'fall', name: 'Fall Semester', note: 'Primary Intake', weeks: 16, startDate: '', endDate: '' },
  { id: 'spring', name: 'Spring Semester', note: 'Standard Term', weeks: 16, startDate: '', endDate: '' },
  { id: 'summer', name: 'Summer Term', note: 'Intensive', weeks: 10, startDate: '', endDate: '' },
];

export const MOCK_ACADEMIC_SESSIONS = [
  {
    id: 'ay-2026-2027',
    shortLabel: '2026–2027',
    name: 'Academic Year 2026–2027',
    calendarTitle: 'Northbridge University Official Calendar',
    startDate: 'Sep 01, 2026',
    endDate: 'Aug 15, 2027',
    startDateIso: '2026-09-01',
    endDateIso: '2027-08-15',
    semestersCount: 3,
    activeSemesterNote: 'Fall 2026 Active',
    progressLabel: 'Fall 2026 In Progress',
    status: 'Active',
    statusOption: 'Active',
    statusTone: 'success',
    isCurrent: true,
    canSetCurrent: false,
    editable: true,
    viewable: true,
    metrics: {
      activeSemesters: 3,
      enrolledStudents: 18420,
      courseOfferings: 1140,
      teachingFaculty: 642,
    },
    semesters: [
      { id: 'fall', name: 'Fall Semester', note: 'Primary Intake', weeks: 16, startDate: '2026-09-01', endDate: '2026-12-18' },
      { id: 'spring', name: 'Spring Semester', note: 'Standard Term', weeks: 16, startDate: '2027-01-18', endDate: '2027-05-14' },
      { id: 'summer', name: 'Summer Term', note: 'Intensive', weeks: 10, startDate: '2027-06-07', endDate: '2027-08-15' },
    ],
    configuredSemesters: [
      {
        id: 'sem-fall-2026',
        name: 'Fall 2026',
        termDates: 'Sep 01 – Dec 18, 2026',
        registrationWindow: 'Aug 01 – Aug 25, 2026',
        finalExams: 'Dec 07 – Dec 18, 2026',
        status: 'Active',
      },
      {
        id: 'sem-spring-2027',
        name: 'Spring 2027',
        termDates: 'Jan 18 – May 14, 2027',
        registrationWindow: 'Nov 15 – Dec 20, 2026',
        finalExams: 'May 03 – May 14, 2027',
        status: 'Scheduled',
      },
      {
        id: 'sem-summer-2027',
        name: 'Summer 2027',
        termDates: 'Jun 07 – Aug 15, 2027',
        registrationWindow: 'Apr 12 – May 28, 2027',
        finalExams: 'Aug 09 – Aug 15, 2027',
        status: 'Draft',
      },
    ],
  },
  {
    id: 'ay-2027-2028',
    shortLabel: '2027–2028',
    name: 'Academic Year 2027–2028',
    calendarTitle: 'Northbridge University Draft Calendar',
    startDate: 'Sep 01, 2027',
    endDate: 'Aug 14, 2028',
    startDateIso: '2027-09-01',
    endDateIso: '2028-08-14',
    semestersCount: 3,
    status: 'Inactive',
    statusOption: 'Inactive (Upcoming)',
    statusTone: 'warning',
    isCurrent: false,
    canSetCurrent: true,
    editable: true,
    viewable: false,
    semesters: [
      { id: 'fall', name: 'Fall Semester', note: 'Primary Intake', weeks: 16, startDate: '2027-09-01', endDate: '2027-12-18' },
      { id: 'spring', name: 'Spring Semester', note: 'Standard Term', weeks: 16, startDate: '2028-01-17', endDate: '2028-05-12' },
      { id: 'summer', name: 'Summer Term', note: 'Intensive', weeks: 10, startDate: '2028-06-05', endDate: '2028-08-14' },
    ],
  },
  {
    id: 'ay-2025-2026',
    shortLabel: '2025–2026',
    name: 'Academic Year 2025–2026',
    calendarTitle: 'Northbridge University Archived Calendar',
    startDate: 'Sep 02, 2025',
    endDate: 'Aug 16, 2026',
    startDateIso: '2025-09-02',
    endDateIso: '2026-08-16',
    semestersCount: 3,
    status: 'Inactive',
    statusOption: 'Inactive (Archived)',
    statusTone: 'neutral',
    isCurrent: false,
    canSetCurrent: false,
    editable: false,
    viewable: true,
    semesters: [
      { id: 'fall', name: 'Fall Semester', note: 'Primary Intake', weeks: 16, startDate: '2025-09-02', endDate: '2025-12-19' },
      { id: 'spring', name: 'Spring Semester', note: 'Standard Term', weeks: 16, startDate: '2026-01-19', endDate: '2026-05-15' },
      { id: 'summer', name: 'Summer Term', note: 'Intensive', weeks: 10, startDate: '2026-06-08', endDate: '2026-08-16' },
    ],
  },
];
