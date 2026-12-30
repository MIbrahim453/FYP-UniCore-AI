export const ROLE_TYPES = Object.freeze({
  SYSTEM: 'SYSTEM',
  DEPARTMENT: 'DEPARTMENT',
});

export const ROLE_SCOPES = Object.freeze({
  UNIVERSITY: 'UNIVERSITY',
  FACULTY: 'FACULTY',
  DEPARTMENT: 'DEPARTMENT',
  OWN: 'OWN',
});

export const SYSTEM_ROLE_CODES = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  DEAN: 'DEAN',
  CHAIRPERSON: 'CHAIRPERSON',
  FACULTY: 'FACULTY',
  STUDENT: 'STUDENT',
  ALUMNI: 'ALUMNI',
});

export const DEPARTMENT_TEMPLATE_CODES = Object.freeze({
  OFFICE_ADMINISTRATOR: 'OFFICE_ADMINISTRATOR',
  EXAMINATION_COORDINATOR: 'EXAMINATION_COORDINATOR',
  TIMETABLE_COORDINATOR: 'TIMETABLE_COORDINATOR',
  ATTENDANCE_COORDINATOR: 'ATTENDANCE_COORDINATOR',
  STUDENT_AFFAIRS_COORDINATOR: 'STUDENT_AFFAIRS_COORDINATOR',
  FACULTY_COORDINATOR: 'FACULTY_COORDINATOR',
  DOCUMENTATION_COORDINATOR: 'DOCUMENTATION_COORDINATOR',
  COMMUNICATION_COORDINATOR: 'COMMUNICATION_COORDINATOR',
  ACADEMIC_COORDINATOR: 'ACADEMIC_COORDINATOR',
});

// Primary institutional system roles. Note: TGM is intentionally excluded as it is
// an additional designation assigned to an existing faculty member, not a primary role.
export const SYSTEM_ROLES = Object.freeze([
  {
    name: 'Super Admin',
    code: SYSTEM_ROLE_CODES.SUPER_ADMIN,
    description:
      'University-wide administrator with authority over faculties, departments, user accounts, roles, and global monitoring.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.UNIVERSITY,
    isSystem: true,
    isTemplate: false,
  },
  {
    name: 'Dean',
    code: SYSTEM_ROLE_CODES.DEAN,
    description:
      'Faculty-level academic leader responsible for overseeing departments, approvals, and analytics within an assigned faculty.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.FACULTY,
    isSystem: true,
    isTemplate: false,
  },
  {
    name: 'Chairperson',
    code: SYSTEM_ROLE_CODES.CHAIRPERSON,
    description:
      'Department head responsible for departmental administration, academic operations, delegated role management, and approvals.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: true,
    isTemplate: false,
  },
  {
    name: 'Faculty',
    code: SYSTEM_ROLE_CODES.FACULTY,
    description:
      'Teaching and academic staff responsible for assigned courses, attendance recording, assessments, and result entry.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: true,
    isTemplate: false,
  },
  {
    name: 'Student',
    code: SYSTEM_ROLE_CODES.STUDENT,
    description:
      'Enrolled student with access to own academic records, courses, timetable, attendance, examinations, results, and requests.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.OWN,
    isSystem: true,
    isTemplate: false,
  },
  {
    name: 'Alumni',
    code: SYSTEM_ROLE_CODES.ALUMNI,
    description:
      'Graduated student with access to own graduate profile, career updates, alumni events, and permitted document requests.',
    type: ROLE_TYPES.SYSTEM,
    scopeType: ROLE_SCOPES.OWN,
    isSystem: true,
    isTemplate: false,
  },
]);

// Global reusable department role templates (not bound to any specific department).
export const DEPARTMENT_ROLE_TEMPLATES = Object.freeze([
  {
    name: 'Office Administrator',
    code: DEPARTMENT_TEMPLATE_CODES.OFFICE_ADMINISTRATOR,
    description:
      'Handles day-to-day departmental office administration, profile records, routine documents, and administrative notices.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Examination Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.EXAMINATION_COORDINATOR,
    description:
      'Coordinates departmental examination schedules, assessment operations, and result compilation/review workflows.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Timetable Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.TIMETABLE_COORDINATOR,
    description:
      'Prepares, updates, and publishes departmental class timetables in coordination with course and faculty schedules.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Attendance Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.ATTENDANCE_COORDINATOR,
    description:
      'Monitors departmental attendance records, performs permitted attendance corrections, and exports attendance reports.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Student Affairs Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.STUDENT_AFFAIRS_COORDINATOR,
    description:
      'Manages student onboarding, records, student service requests, announcements, and alumni engagement support.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Faculty Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.FACULTY_COORDINATOR,
    description:
      'Maintains departmental faculty records, supports credential verification, and assists with lecturer allocation recommendations.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Documentation Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.DOCUMENTATION_COORDINATOR,
    description:
      'Manages departmental document creation, submission tracking, review preparation, and archival reporting.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Communication Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.COMMUNICATION_COORDINATOR,
    description:
      'Manages departmental announcements, notices, and communication channels for students, faculty, and alumni.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
  {
    name: 'Academic Coordinator',
    code: DEPARTMENT_TEMPLATE_CODES.ACADEMIC_COORDINATOR,
    description:
      'Coordinates academic programs, course offerings, lecturer allocation proposals, and departmental academic analytics.',
    type: ROLE_TYPES.DEPARTMENT,
    scopeType: ROLE_SCOPES.DEPARTMENT,
    isSystem: false,
    isTemplate: true,
  },
]);

export const PREDEFINED_ROLES = Object.freeze([...SYSTEM_ROLES, ...DEPARTMENT_ROLE_TEMPLATES]);
