/*
 * TEMPORARY MOCK DATA — Immutable Audit Logs.
 * Used only for isolated UI development until the audit trail API contract
 * is connected. Do not present as live institutional security records.
 */

export const AUDIT_MODULES = [
  'Roles & Permissions',
  'Departments',
  'Academic Sessions',
  'Faculties',
];

export const MOCK_AUDIT_LOGS = [
  {
    id: 'AUD-9482',
    user: 'Dr. A. Pendelton',
    actorFull: 'Dr. A. Pendelton (Super Admin)',
    action: 'Updated Role Permissions',
    module: 'Roles & Permissions',
    scope: 'University-wide',
    dateIso: '2026-12-10',
    timestamp: 'Dec 10, 2026 · 10:42 AM',
    verified: true,
    before: 'Department Chairperson: dmc.transcript.approve = Disabled',
    after: 'Department Chairperson: dmc.transcript.approve = Enabled',
  },
  {
    id: 'AUD-9481',
    user: 'Dr. A. Pendelton',
    actorFull: 'Dr. A. Pendelton (Super Admin)',
    action: 'Assigned Chairperson',
    module: 'Departments',
    scope: 'DEPT-CS',
    dateIso: '2026-12-09',
    timestamp: 'Dec 09, 2026 · 03:18 PM',
    verified: true,
    before: 'DEPT-CS Chairperson: Prof. Arthur Pendelton',
    after: 'DEPT-CS Chairperson: Dr. Elena Rostova',
  },
  {
    id: 'AUD-9480',
    user: 'Dr. A. Pendelton',
    actorFull: 'Dr. A. Pendelton (Super Admin)',
    action: 'Set Current Session',
    module: 'Academic Sessions',
    scope: 'University-wide',
    dateIso: '2026-12-05',
    timestamp: 'Dec 05, 2026 · 09:05 AM',
    verified: true,
    before: 'Active Session: Academic Year 2025–2026',
    after: 'Active Session: Academic Year 2026–2027',
  },
  {
    id: 'AUD-9479',
    user: 'Dr. Rajiv Kapor',
    actorFull: 'Dr. Rajiv Kapor (Faculty Dean)',
    action: 'Updated Faculty Contact',
    module: 'Faculties',
    scope: 'FAC-ENG',
    dateIso: '2026-12-02',
    timestamp: 'Dec 02, 2026 · 02:14 PM',
    verified: true,
    before: 'Office Location: Engineering Hall, Suite 104',
    after: 'Office Location: Engineering Hall, Suite 210',
  },
];
