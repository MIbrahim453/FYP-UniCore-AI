/*
 * TEMPORARY MOCK DATA — Institutional Role Directory.
 * Used only for isolated UI development until the RBAC / roles API contract
 * is connected. Do not present as live institutional authorization data.
 */

export const ROLE_STATUS_TONES = {
  System: 'primary',
  Active: 'success',
  Inactive: 'neutral',
};

export const MOCK_ROLES = [
  {
    id: 'role-super-admin',
    name: 'Super Admin',
    description: 'Full university governance, security policies, and system configuration.',
    assignedUsers: 4,
    scope: 'University-wide',
    status: 'System',
  },
  {
    id: 'role-faculty-dean',
    name: 'Faculty Dean',
    description: 'Oversees faculty-level departments, workload approvals, and academic budgets.',
    assignedUsers: 8,
    scope: 'Faculty',
    status: 'Active',
  },
  {
    id: 'role-dept-chair',
    name: 'Department Chairperson',
    description: 'Manages course allocation, timetables, and faculty workloads within a department.',
    assignedUsers: 24,
    scope: 'Department',
    status: 'Active',
  },
  {
    id: 'role-registrar',
    name: 'Academic Registrar',
    description: 'Maintains student transcripts, DMCs, graduation audits, and session calendars.',
    assignedUsers: 12,
    scope: 'University-wide',
    status: 'Active',
  },
  {
    id: 'role-faculty-member',
    name: 'Faculty Member',
    description: 'Submits attendance, grades, course materials, and document requests.',
    assignedUsers: 412,
    scope: 'Department',
    status: 'Active',
  },
  {
    id: 'role-student',
    name: 'Student',
    description: 'Accesses enrolled courses, personal timetable, attendance records, and approved transcripts.',
    assignedUsers: 24892,
    scope: 'Personal',
    status: 'Active',
  },
];

export const PERMISSION_MODULES = [
  'Academic & Courses',
  'Faculty & Staff',
  'Student Records & DMC',
  'Governance & Approvals',
];

export const PERMISSION_SCOPES = ['Department', 'Faculty', 'University'];

export const PERMISSION_STATUSES = ['Active', 'Deprecated'];

export const PERMISSION_STATUS_TONES = {
  Active: 'success',
  Deprecated: 'warning',
};

export const TOTAL_SYSTEM_PERMISSIONS = 42;

export const MOCK_PERMISSIONS = [
  {
    id: 'perm-1',
    name: 'course.allocation.approve',
    module: 'Academic & Courses',
    description: 'Approve AI-generated or manual lecturer-to-course assignments for a term.',
    scope: 'Department',
    status: 'Active',
  },
  {
    id: 'perm-2',
    name: 'timetable.schedule.manage',
    module: 'Academic & Courses',
    description: 'Create, resolve conflicts, and publish departmental room and lecture timetables.',
    scope: 'Department',
    status: 'Active',
  },
  {
    id: 'perm-3',
    name: 'faculty.workload.view',
    module: 'Faculty & Staff',
    description: 'Inspect teaching credit-hour load and research release metrics across departments.',
    scope: 'Faculty',
    status: 'Active',
  },
  {
    id: 'perm-4',
    name: 'dmc.transcript.approve',
    module: 'Student Records & DMC',
    description: 'Authorize official Detailed Marks Certificates (DMC) and degree transcripts.',
    scope: 'University',
    status: 'Active',
  },
  {
    id: 'perm-5',
    name: 'roles.assignment.manage',
    module: 'Governance & Approvals',
    description: 'Grant or revoke institutional roles and organizational scopes for users.',
    scope: 'University',
    status: 'Active',
  },
  {
    id: 'perm-6',
    name: 'legacy.sheet.export',
    module: 'Governance & Approvals',
    description: 'Legacy CSV grade sheet export (replaced by unified DMC workflow).',
    scope: 'Faculty',
    status: 'Deprecated',
  },
];

export const PERMISSION_ACTIONS = ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Manage'];

export const PERMISSION_MODULE_GROUPS = [
  {
    id: 'academic-courses',
    title: 'Academic & Courses',
    description: 'Course catalog, AI course allocation, and departmental timetable scheduling.',
    scopeLabel: 'Department Scope',
    capabilities: [
      {
        id: 'course-catalog',
        title: 'Course Catalog & Offerings',
        description: 'Manage semester course sections, prerequisites, and credit structures.',
      },
      {
        id: 'ai-allocation',
        title: 'AI Course Allocation & Timetables',
        description: 'Run AI lecturer-course matching, adjust allocations, and publish schedules.',
      },
    ],
  },
  {
    id: 'records-governance',
    title: 'Student Records & Governance',
    description: 'Examination results, DMC sign-offs, and institutional role governance.',
    scopeLabel: 'Restricted Scope',
    capabilities: [
      {
        id: 'results-dmc',
        title: 'Results & DMC Workflow',
        description: 'Review departmental grade submissions and endorse official DMC batches.',
      },
      {
        id: 'roles-audit',
        title: 'System Roles & Audit Policies',
        description: 'Modify university-wide authorization policies and inspect security audit logs.',
      },
    ],
  },
];

export const MOCK_ROLE_PERMISSION_PRESETS = {
  'role-super-admin': {
    'course-catalog': ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Manage'],
    'ai-allocation': ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Manage'],
    'results-dmc': ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Manage'],
    'roles-audit': ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Manage'],
  },
  'role-faculty-dean': {
    'course-catalog': ['View', 'Approve', 'Manage'],
    'ai-allocation': ['View', 'Approve', 'Manage'],
    'results-dmc': ['View', 'Approve'],
    'roles-audit': ['View'],
  },
  'role-dept-chair': {
    'course-catalog': ['View', 'Create', 'Edit', 'Approve', 'Manage'],
    'ai-allocation': ['View', 'Create', 'Edit', 'Approve', 'Manage'],
    'results-dmc': ['View', 'Approve'],
    'roles-audit': [],
  },
  'role-registrar': {
    'course-catalog': ['View', 'Edit'],
    'ai-allocation': ['View'],
    'results-dmc': ['View', 'Create', 'Edit', 'Approve', 'Manage'],
    'roles-audit': ['View'],
  },
  'role-faculty-member': {
    'course-catalog': ['View'],
    'ai-allocation': ['View'],
    'results-dmc': ['View', 'Create', 'Edit'],
    'roles-audit': [],
  },
  'role-student': {
    'course-catalog': ['View'],
    'ai-allocation': ['View'],
    'results-dmc': ['View'],
    'roles-audit': [],
  },
};

export const SCOPE_LEVEL_OPTIONS = ['Department Scope', 'Faculty Scope', 'University-wide Scope'];

export const SCOPE_TARGETS_BY_LEVEL = {
  'Department Scope': [
    'Computer Science (DEPT-CS)',
    'Electrical Engineering (DEPT-EE)',
    'Data Science & AI (DEPT-DSAI)',
    'Finance & Quantitative Analytics (DEPT-FQA)',
    'Mechanical Engineering (DEPT-ME)',
  ],
  'Faculty Scope': [
    'School of Engineering (FAC-ENG)',
    'School of Business & Economics (FAC-ECON)',
    'College of Natural Sciences (FAC-SCI)',
    'Faculty of Medicine & Health (FAC-MED)',
    'School of Computing & Informatics (FAC-COMP)',
  ],
  'University-wide Scope': ['All Campuses (University-wide)'],
};

export const MOCK_TARGET_USERS = [
  'Dr. Alan Mercer (a.mercer@northbridge.edu)',
  'Dr. Elena Rostova (e.rostova@northbridge.edu)',
  'Dr. Rajiv Kapor (r.kapor@northbridge.edu)',
  'Dr. Priya Nair (p.nair@northbridge.edu)',
  'Dr. Nadia Farouk (n.farouk@northbridge.edu)',
];

export const MOCK_EXISTING_ASSIGNMENTS = [
  {
    id: 'grant-1',
    user: 'Dr. Rajiv Kapor',
    role: 'Faculty Dean',
    scope: 'School of Engineering (FAC-ENG)',
    effectiveSince: 'Sep 01, 2022',
  },
  {
    id: 'grant-2',
    user: 'Dr. Elena Rostova',
    role: 'Department Chairperson',
    scope: 'Computer Science (DEPT-CS)',
    effectiveSince: 'Sep 01, 2023',
  },
  {
    id: 'grant-3',
    user: 'Dr. Priya Nair',
    role: 'Department Chairperson',
    scope: 'Data Science & AI (DEPT-DSAI)',
    effectiveSince: 'Aug 15, 2026',
  },
];

export const MOCK_ASSIGNMENT_HISTORY = [
  {
    id: 'ah-1',
    tone: 'success',
    text: 'Assigned Dr. Priya Nair as Department Chairperson for Data Science & AI (DEPT-DSAI).',
    meta: 'Aug 15, 2026 · By Dr. A. Pendelton',
  },
  {
    id: 'ah-2',
    tone: 'primary',
    text: 'Extended Faculty Dean scope for Dr. Rajiv Kapor to include Robotics & Autonomous Systems.',
    meta: 'Jul 02, 2026 · By Dr. A. Pendelton',
  },
];
