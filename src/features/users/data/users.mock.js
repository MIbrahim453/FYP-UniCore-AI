/*
 * TEMPORARY MOCK DATA — Institutional User Directory.
 * Used only for isolated UI development until the users API contract
 * is connected. Do not present as live institutional user records.
 */

export const USER_ROLE_OPTIONS = [
  'Super Admin',
  'Faculty Dean',
  'Department Chairperson',
  'Academic Registrar',
  'Faculty Member',
  'Department Staff',
];

export const USER_STATUS_OPTIONS = ['Active', 'Pending', 'Suspended'];

export const USER_STATUS_TONES = {
  Active: 'success',
  Pending: 'warning',
  Suspended: 'danger',
};

export const MOCK_USERS = [
  {
    id: 'usr-1',
    name: 'Dr. A. Pendelton',
    email: 'a.pendelton@northbridge.edu',
    role: 'Super Admin',
    scope: 'University-wide',
    status: 'Active',
    lastActive: 'Today, 10:42 AM',
  },
  {
    id: 'usr-2',
    name: 'Dr. Rajiv Kapor',
    email: 'r.kapor@northbridge.edu',
    role: 'Faculty Dean',
    scope: 'School of Engineering (FAC-ENG)',
    status: 'Active',
    lastActive: 'Today, 09:55 AM',
  },
  {
    id: 'usr-3',
    name: 'Dr. Elena Rostova',
    email: 'e.rostova@northbridge.edu',
    role: 'Department Chairperson',
    scope: 'Computer Science (DEPT-CS)',
    status: 'Active',
    lastActive: 'Today, 09:40 AM',
  },
  {
    id: 'usr-4',
    name: 'Ms. Catherine Brooks',
    email: 'c.brooks@northbridge.edu',
    role: 'Academic Registrar',
    scope: 'University-wide',
    status: 'Active',
    lastActive: 'Yesterday, 05:10 PM',
  },
  {
    id: 'usr-5',
    name: 'Dr. Amara Okafor',
    email: 'a.okafor@northbridge.edu',
    role: 'Faculty Dean',
    scope: 'Economics & Business (FAC-ECON)',
    status: 'Active',
    lastActive: 'Yesterday, 04:05 PM',
  },
  {
    id: 'usr-6',
    name: 'Dr. Priya Nair',
    email: 'p.nair@northbridge.edu',
    role: 'Department Chairperson',
    scope: 'Data Science & AI (DEPT-DSAI)',
    status: 'Active',
    lastActive: 'Dec 10, 2026',
  },
  {
    id: 'usr-7',
    name: 'Dr. Alan Mercer',
    email: 'a.mercer@northbridge.edu',
    role: 'Faculty Member',
    scope: 'Computer Science (DEPT-CS)',
    status: 'Active',
    lastActive: 'Dec 10, 2026',
  },
  {
    id: 'usr-8',
    name: 'Prof. David K. Chen',
    email: 'd.chen@northbridge.edu',
    role: 'Department Chairperson',
    scope: 'Electrical Engineering (DEPT-EE)',
    status: 'Active',
    lastActive: 'Dec 09, 2026',
  },
  {
    id: 'usr-9',
    name: 'Mr. Jordan Ellis',
    email: 'j.ellis@northbridge.edu',
    role: 'Department Staff',
    scope: 'Mechanical Engineering (DEPT-ME)',
    status: 'Pending',
    lastActive: 'Invitation sent',
  },
  {
    id: 'usr-10',
    name: 'Dr. Victor Hugo',
    email: 'v.hugo@northbridge.edu',
    role: 'Faculty Member',
    scope: 'Pharmacology (DEPT-PHAR)',
    status: 'Suspended',
    lastActive: 'Nov 18, 2026',
  },
];
