export const PERMISSION_MODULES = Object.freeze({
  UNIVERSITY: 'university',
  USERS: 'users',
  ROLES: 'roles',
  FACULTY: 'faculty',
  PROGRAMS: 'programs',
  COURSES: 'courses',
  ALLOCATIONS: 'allocations',
  TIMETABLE: 'timetable',
  STUDENTS: 'students',
  ATTENDANCE: 'attendance',
  EXAMS: 'exams',
  RESULTS: 'results',
  DOCUMENTS: 'documents',
  NOTIFICATIONS: 'notifications',
  ANALYTICS: 'analytics',
  ALUMNI: 'alumni',
});

export const PERMISSIONS = Object.freeze([
  // University Management
  {
    code: 'faculties.create',
    name: 'Create Faculty',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'Create new university faculties.',
  },
  {
    code: 'faculties.view',
    name: 'View Faculties',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'View university faculties and their details.',
  },
  {
    code: 'faculties.update',
    name: 'Update Faculty',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'Update existing university faculty information.',
  },
  {
    code: 'departments.create',
    name: 'Create Department',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'Create new academic departments within faculties.',
  },
  {
    code: 'departments.view',
    name: 'View Departments',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'View academic departments and their details.',
  },
  {
    code: 'departments.update',
    name: 'Update Department',
    module: PERMISSION_MODULES.UNIVERSITY,
    description: 'Update existing academic department information.',
  },

  // User Management
  {
    code: 'users.create',
    name: 'Create User',
    module: PERMISSION_MODULES.USERS,
    description: 'Create new user accounts in the system.',
  },
  {
    code: 'users.view',
    name: 'View Users',
    module: PERMISSION_MODULES.USERS,
    description: 'View user accounts and basic profile information.',
  },
  {
    code: 'users.update',
    name: 'Update User',
    module: PERMISSION_MODULES.USERS,
    description: 'Update existing user account details.',
  },
  {
    code: 'users.deactivate',
    name: 'Deactivate User',
    module: PERMISSION_MODULES.USERS,
    description: 'Deactivate or suspend user accounts.',
  },
  {
    code: 'users.assignRoles',
    name: 'Assign User Roles',
    module: PERMISSION_MODULES.USERS,
    description: 'Assign or revoke roles for user accounts.',
  },

  // Role Management
  {
    code: 'roles.create',
    name: 'Create Role',
    module: PERMISSION_MODULES.ROLES,
    description: 'Create new custom roles within permitted scope.',
  },
  {
    code: 'roles.view',
    name: 'View Roles',
    module: PERMISSION_MODULES.ROLES,
    description: 'View system roles, role templates, and custom roles.',
  },
  {
    code: 'roles.update',
    name: 'Update Role',
    module: PERMISSION_MODULES.ROLES,
    description: 'Update role metadata and permission assignments.',
  },
  {
    code: 'roles.deactivate',
    name: 'Deactivate Role',
    module: PERMISSION_MODULES.ROLES,
    description: 'Deactivate non-system roles.',
  },

  // Faculty Management
  {
    code: 'faculty.create',
    name: 'Create Faculty Member',
    module: PERMISSION_MODULES.FACULTY,
    description: 'Create new faculty member profiles.',
  },
  {
    code: 'faculty.view',
    name: 'View Faculty Members',
    module: PERMISSION_MODULES.FACULTY,
    description: 'View faculty member profiles and details.',
  },
  {
    code: 'faculty.update',
    name: 'Update Faculty Member',
    module: PERMISSION_MODULES.FACULTY,
    description: 'Update existing faculty member profiles.',
  },
  {
    code: 'faculty.import',
    name: 'Import Faculty Members',
    module: PERMISSION_MODULES.FACULTY,
    description: 'Bulk import faculty member records.',
  },
  {
    code: 'faculty.verify',
    name: 'Verify Faculty Member',
    module: PERMISSION_MODULES.FACULTY,
    description: 'Verify faculty credentials and profile records.',
  },

  // Academic Programs
  {
    code: 'programs.create',
    name: 'Create Academic Program',
    module: PERMISSION_MODULES.PROGRAMS,
    description: 'Create new academic degree or diploma programs.',
  },
  {
    code: 'programs.view',
    name: 'View Academic Programs',
    module: PERMISSION_MODULES.PROGRAMS,
    description: 'View academic programs and curricula.',
  },
  {
    code: 'programs.update',
    name: 'Update Academic Program',
    module: PERMISSION_MODULES.PROGRAMS,
    description: 'Update existing academic program details.',
  },
  {
    code: 'programs.approve',
    name: 'Approve Academic Program',
    module: PERMISSION_MODULES.PROGRAMS,
    description: 'Approve proposed or updated academic programs.',
  },

  // Course Management
  {
    code: 'courses.create',
    name: 'Create Course',
    module: PERMISSION_MODULES.COURSES,
    description: 'Create new academic courses.',
  },
  {
    code: 'courses.view',
    name: 'View Courses',
    module: PERMISSION_MODULES.COURSES,
    description: 'View course catalog and course details.',
  },
  {
    code: 'courses.update',
    name: 'Update Course',
    module: PERMISSION_MODULES.COURSES,
    description: 'Update existing course details and syllabi.',
  },
  {
    code: 'courses.delete',
    name: 'Delete Course',
    module: PERMISSION_MODULES.COURSES,
    description: 'Remove or archive courses from the catalog.',
  },

  // Lecturer Allocation
  {
    code: 'allocations.recommend',
    name: 'Recommend Lecturer Allocation',
    module: PERMISSION_MODULES.ALLOCATIONS,
    description: 'Recommend lecturers for course offerings.',
  },
  {
    code: 'allocations.review',
    name: 'Review Lecturer Allocation',
    module: PERMISSION_MODULES.ALLOCATIONS,
    description: 'Review proposed lecturer allocations.',
  },
  {
    code: 'allocations.approve',
    name: 'Approve Lecturer Allocation',
    module: PERMISSION_MODULES.ALLOCATIONS,
    description: 'Approve final lecturer course allocations.',
  },

  // Timetable Management
  {
    code: 'timetable.create',
    name: 'Create Timetable',
    module: PERMISSION_MODULES.TIMETABLE,
    description: 'Create class and departmental timetables.',
  },
  {
    code: 'timetable.view',
    name: 'View Timetable',
    module: PERMISSION_MODULES.TIMETABLE,
    description: 'View published and draft timetables.',
  },
  {
    code: 'timetable.update',
    name: 'Update Timetable',
    module: PERMISSION_MODULES.TIMETABLE,
    description: 'Modify existing timetable schedules.',
  },
  {
    code: 'timetable.publish',
    name: 'Publish Timetable',
    module: PERMISSION_MODULES.TIMETABLE,
    description: 'Publish finalized timetables to faculty and students.',
  },

  // Student Management
  {
    code: 'students.create',
    name: 'Create Student',
    module: PERMISSION_MODULES.STUDENTS,
    description: 'Create new student profiles and enrollment records.',
  },
  {
    code: 'students.view',
    name: 'View Students',
    module: PERMISSION_MODULES.STUDENTS,
    description: 'View student profiles and academic records.',
  },
  {
    code: 'students.update',
    name: 'Update Student',
    module: PERMISSION_MODULES.STUDENTS,
    description: 'Update existing student profile information.',
  },
  {
    code: 'students.import',
    name: 'Import Students',
    module: PERMISSION_MODULES.STUDENTS,
    description: 'Bulk import student enrollment records.',
  },

  // Attendance Management
  {
    code: 'attendance.create',
    name: 'Create Attendance Record',
    module: PERMISSION_MODULES.ATTENDANCE,
    description: 'Record student attendance for scheduled sessions.',
  },
  {
    code: 'attendance.view',
    name: 'View Attendance Records',
    module: PERMISSION_MODULES.ATTENDANCE,
    description: 'View attendance logs and summaries.',
  },
  {
    code: 'attendance.update',
    name: 'Update Attendance Record',
    module: PERMISSION_MODULES.ATTENDANCE,
    description: 'Update recently recorded attendance entries.',
  },
  {
    code: 'attendance.correct',
    name: 'Correct Attendance Record',
    module: PERMISSION_MODULES.ATTENDANCE,
    description: 'Apply authorized corrections to locked attendance records.',
  },

  // Examination Management
  {
    code: 'exams.create',
    name: 'Create Examination',
    module: PERMISSION_MODULES.EXAMS,
    description: 'Create examination schedules and assessment entries.',
  },
  {
    code: 'exams.view',
    name: 'View Examinations',
    module: PERMISSION_MODULES.EXAMS,
    description: 'View examination schedules and details.',
  },
  {
    code: 'exams.update',
    name: 'Update Examination',
    module: PERMISSION_MODULES.EXAMS,
    description: 'Update existing examination schedules and metadata.',
  },
  {
    code: 'exams.publish',
    name: 'Publish Examination',
    module: PERMISSION_MODULES.EXAMS,
    description: 'Publish finalized examination schedules.',
  },

  // Result Management
  {
    code: 'results.create',
    name: 'Create Result',
    module: PERMISSION_MODULES.RESULTS,
    description: 'Enter student assessment and examination results.',
  },
  {
    code: 'results.view',
    name: 'View Results',
    module: PERMISSION_MODULES.RESULTS,
    description: 'View student grades and result sheets.',
  },
  {
    code: 'results.update',
    name: 'Update Result',
    module: PERMISSION_MODULES.RESULTS,
    description: 'Update draft or unapproved result entries.',
  },
  {
    code: 'results.review',
    name: 'Review Results',
    module: PERMISSION_MODULES.RESULTS,
    description: 'Review submitted results for accuracy and compliance.',
  },
  {
    code: 'results.approve',
    name: 'Approve Results',
    module: PERMISSION_MODULES.RESULTS,
    description: 'Approve reviewed results prior to publication.',
  },
  {
    code: 'results.publish',
    name: 'Publish Results',
    module: PERMISSION_MODULES.RESULTS,
    description: 'Publish approved results to students.',
  },

  // Document Management
  {
    code: 'documents.create',
    name: 'Create Document',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'Create official documents or service requests.',
  },
  {
    code: 'documents.view',
    name: 'View Documents',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'View permitted documents and request records.',
  },
  {
    code: 'documents.submit',
    name: 'Submit Document',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'Submit documents or requests for processing and approval.',
  },
  {
    code: 'documents.review',
    name: 'Review Document',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'Review submitted documents and requests.',
  },
  {
    code: 'documents.approve',
    name: 'Approve Document',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'Approve reviewed documents or requests.',
  },
  {
    code: 'documents.reject',
    name: 'Reject Document',
    module: PERMISSION_MODULES.DOCUMENTS,
    description: 'Reject submitted documents or requests with remarks.',
  },

  // Notifications
  {
    code: 'notifications.create',
    name: 'Create Notification',
    module: PERMISSION_MODULES.NOTIFICATIONS,
    description: 'Create announcements and notifications.',
  },
  {
    code: 'notifications.view',
    name: 'View Notifications',
    module: PERMISSION_MODULES.NOTIFICATIONS,
    description: 'View announcements and notifications.',
  },
  {
    code: 'notifications.manage',
    name: 'Manage Notifications',
    module: PERMISSION_MODULES.NOTIFICATIONS,
    description: 'Update, archive, or manage notification channels and notices.',
  },

  // Analytics and Reporting
  {
    code: 'analytics.view',
    name: 'View Analytics',
    module: PERMISSION_MODULES.ANALYTICS,
    description: 'View institutional, faculty, or departmental analytics dashboards.',
  },
  {
    code: 'reports.export',
    name: 'Export Reports',
    module: PERMISSION_MODULES.ANALYTICS,
    description: 'Export structured reports and summary datasets.',
  },

  // Alumni Management
  {
    code: 'alumni.view',
    name: 'View Alumni',
    module: PERMISSION_MODULES.ALUMNI,
    description: 'View alumni profiles, opportunities, and engagement records.',
  },
  {
    code: 'alumni.update',
    name: 'Update Alumni Profile',
    module: PERMISSION_MODULES.ALUMNI,
    description: 'Update alumni profile and career information.',
  },
  {
    code: 'alumni.manage',
    name: 'Manage Alumni',
    module: PERMISSION_MODULES.ALUMNI,
    description: 'Manage alumni directory, mentorship programs, and events.',
  },
]);

export const PERMISSION_CODES = Object.freeze(
  Object.fromEntries(PERMISSIONS.map((permission) => [permission.code, permission.code]))
);
