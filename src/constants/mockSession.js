/*
 * TEMPORARY MOCK SESSION DATA — for isolated UI development only.
 * Replace with the authenticated user, institution, academic sessions, and
 * notifications returned by the backend once the auth / session APIs exist.
 * Do not treat these values as real institutional data.
 */

export const MOCK_CURRENT_USER = {
  name: 'Dr. A. Pendelton',
  initials: 'AP',
  role: 'super-admin',
  roleLabel: 'Super Admin',
  headerRoleLabel: 'Super Admin',
  homePath: '/admin/dashboard',
  settingsPath: '/admin/settings',
  searchPlaceholder: 'Search faculties, users...',
};

export const MOCK_INSTITUTION = {
  name: 'Northbridge Univ.',
  syncLabel: 'SIS Sync Active',
};

export const MOCK_ROLE_SESSIONS = {
  'super-admin': {
    user: MOCK_CURRENT_USER,
    institution: MOCK_INSTITUTION,
  },
  dean: {
    user: {
      name: 'Dr. Rajiv Kapor',
      initials: 'RK',
      role: 'dean',
      roleLabel: 'Faculty Dean',
      headerRoleLabel: 'Dean of Engineering',
      scopeLabel: 'School of Engineering',
      homePath: '/dean/dashboard',
      settingsPath: '/dean/settings',
      searchPlaceholder: 'Search faculty or courses...',
    },
    institution: {
      name: 'School of Engineering',
      syncLabel: 'FAC-ENG Scope',
    },
  },
  chairperson: {
    user: {
      name: 'Dr. Elena Rostova',
      initials: 'ER',
      role: 'chairperson',
      roleLabel: 'Chairperson',
      headerRoleLabel: 'Chairperson · CS',
      scopeLabel: 'Computer Science',
      homePath: '/chair/dashboard',
      settingsPath: '/chair/settings',
      searchPlaceholder: 'Search courses, faculty...',
    },
    institution: {
      name: 'Computer Science',
      syncLabel: 'DEPT-CS Scope',
    },
  },
};

export const MOCK_ACADEMIC_TERMS = [
  { id: 'fall-2026', label: 'Fall 2026', status: 'Active' },
  { id: 'summer-2026', label: 'Summer 2026', status: 'Closed' },
  { id: 'spring-2026', label: 'Spring 2026', status: 'Closed' },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'AI Retention Alert: Engineering Cohort',
    body: '142 first-year students flagged for advisor outreach.',
    tone: 'ai',
    time: 'Today, 08:15 AM',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Accreditation Audit Packet Ready',
    body: 'Fall 2026 faculty ratio report compiled.',
    tone: 'neutral',
    time: 'Yesterday, 5:40 PM',
    unread: true,
  },
  {
    id: 'n-3',
    title: 'Department onboarding checklist',
    body: 'Quantitative Finance setup is awaiting review.',
    tone: 'neutral',
    time: 'Dec 10, 2026',
    unread: true,
  },
  {
    id: 'n-4',
    title: 'Timetable conflict cleared',
    body: 'Room B-204 double booking resolved by the Registrar Office.',
    tone: 'neutral',
    time: 'Dec 09, 2026',
    unread: true,
  },
];
