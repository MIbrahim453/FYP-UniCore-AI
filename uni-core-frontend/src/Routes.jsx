import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import AuthLayout from './layouts/AuthLayout/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout/DashboardLayout';
import LandingPage from './features/landing/pages/LandingPage';
import NotFoundPage from './features/landing/pages/NotFoundPage';
import SignInPage from './features/auth/pages/SignInPage';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';
import SessionExpiredPage from './features/auth/pages/SessionExpiredPage';
import SuperAdminDashboardPage from './features/dashboard/pages/SuperAdminDashboardPage';
import DeanDashboardPage from './features/dashboard/pages/DeanDashboardPage';
import ChairpersonDashboardPage from './features/dashboard/pages/ChairpersonDashboardPage';
import ModuleUnavailablePage from './features/dashboard/pages/ModuleUnavailablePage';
import FacultyManagementPage from './features/faculties/pages/FacultyManagementPage';
import FacultyDetailPage from './features/faculties/pages/FacultyDetailPage';
import CreateEditFacultyPage from './features/faculties/pages/CreateEditFacultyPage';
import DepartmentFacultyPage from './features/faculties/pages/DepartmentFacultyPage';
import FacultyMemberDetailPage from './features/faculties/pages/FacultyMemberDetailPage';
import CreateEditFacultyMemberPage from './features/faculties/pages/CreateEditFacultyMemberPage';
import DepartmentStudentsPage from './features/students/pages/DepartmentStudentsPage';
import StudentDetailPage from './features/students/pages/StudentDetailPage';
import CreateEditStudentPage from './features/students/pages/CreateEditStudentPage';
import AcademicProgramsPage from './features/academic-programs/pages/AcademicProgramsPage';
import ProgramDetailPage from './features/academic-programs/pages/ProgramDetailPage';
import CreateEditProgramPage from './features/academic-programs/pages/CreateEditProgramPage';
import CourseCataloguePage from './features/courses/pages/CourseCataloguePage';
import CourseDetailPage from './features/courses/pages/CourseDetailPage';
import AiCourseAllocationPage from './features/lecturer-allocation/pages/AiCourseAllocationPage';
import LecturerComparisonPage from './features/lecturer-allocation/pages/LecturerComparisonPage';
import AttendanceOverviewPage from './features/attendance/pages/AttendanceOverviewPage';
import CourseAttendanceRosterPage from './features/attendance/pages/CourseAttendanceRosterPage';
import AttendanceSubmissionPage from './features/attendance/pages/AttendanceSubmissionPage';
import AttendanceReportsPage from './features/attendance/pages/AttendanceReportsPage';
import ExaminationDashboardPage from './features/examinations/pages/ExaminationDashboardPage';
import ExaminationSchedulePage from './features/examinations/pages/ExaminationSchedulePage';
import CreateEditExaminationPage from './features/examinations/pages/CreateEditExaminationPage';
import ExaminationDetailPage from './features/examinations/pages/ExaminationDetailPage';
import ExaminationReportsPage from './features/examinations/pages/ExaminationReportsPage';
import TimetableOverviewPage from './features/timetable/pages/TimetableOverviewPage';
import TimetableBuilderPage from './features/timetable/pages/TimetableBuilderPage';
import TimetableAvailabilityPage from './features/timetable/pages/TimetableAvailabilityPage';
import TimetableConflictsPage from './features/timetable/pages/TimetableConflictsPage';
import TimetableConflictResolutionPage from './features/timetable/pages/TimetableConflictResolutionPage';
import TimetablePublishPage from './features/timetable/pages/TimetablePublishPage';
import MarksEntryPage from './features/results/pages/MarksEntryPage';
import ResultSummaryPage from './features/results/pages/ResultSummaryPage';
import ResultSubmissionPage from './features/results/pages/ResultSubmissionPage';
import ResultReviewPage from './features/results/pages/ResultReviewPage';
import StudentResultsPage from './features/results/pages/StudentResultsPage';
import DmcDirectoryPage from './features/dmc/pages/DmcDirectoryPage';
import DmcPreviewPage from './features/dmc/pages/DmcPreviewPage';
import DmcApprovalWorkflowPage from './features/dmc/pages/DmcApprovalWorkflowPage';
import DmcApprovalActionsPage from './features/dmc/pages/DmcApprovalActionsPage';
import FinalDmcPage from './features/dmc/pages/FinalDmcPage';
import DocumentDashboardPage from './features/documents/pages/DocumentDashboardPage';
import DocumentDirectoryPage from './features/documents/pages/DocumentDirectoryPage';
import DocumentDetailPage from './features/documents/pages/DocumentDetailPage';
import DocumentApprovalInboxPage from './features/documents/pages/DocumentApprovalInboxPage';
import DocumentApprovalTimelinePage from './features/documents/pages/DocumentApprovalTimelinePage';
import DepartmentManagementPage from './features/departments/pages/DepartmentManagementPage';
import DepartmentDetailPage from './features/departments/pages/DepartmentDetailPage';
import DepartmentLeadershipPage from './features/departments/pages/DepartmentLeadershipPage';
import CreateDepartmentPage from './features/departments/pages/CreateDepartmentPage';
import DeanDepartmentsPage from './features/departments/pages/DeanDepartmentsPage';
import DeanDepartmentDetailPage from './features/departments/pages/DeanDepartmentDetailPage';
import RolesPermissionsPage from './features/users/pages/RolesPermissionsPage';
import PermissionCataloguePage from './features/users/pages/PermissionCataloguePage';
import RolePermissionConfigPage from './features/users/pages/RolePermissionConfigPage';
import ResponsibilityAssignmentPage from './features/users/pages/ResponsibilityAssignmentPage';
import AcademicSessionsPage from './features/university/pages/AcademicSessionsPage';
import AcademicSessionDetailPage from './features/university/pages/AcademicSessionDetailPage';
import CreateEditAcademicSessionPage from './features/university/pages/CreateEditAcademicSessionPage';
import UniversityProfilePage from './features/university/pages/UniversityProfilePage';
import UserManagementPage from './features/users/pages/UserManagementPage';
import AuditLogsPage from './features/reports/pages/AuditLogsPage';
import AnalyticsReportsPage from './features/reports/pages/AnalyticsReportsPage';
import DepartmentComparisonPage from './features/reports/pages/DepartmentComparisonPage';
import SystemSettingsPage from './features/settings/pages/SystemSettingsPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/session-expired" element={<SessionExpiredPage />} />
      </Route>
      <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin" element={<DashboardLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<SuperAdminDashboardPage />} />
        <Route path="university-profile" element={<UniversityProfilePage />} />
        <Route path="faculties" element={<FacultyManagementPage />} />
        <Route path="faculties/new" element={<CreateEditFacultyPage />} />
        <Route path="faculties/:facultyId" element={<FacultyDetailPage />} />
        <Route path="faculties/:facultyId/edit" element={<CreateEditFacultyPage />} />
        <Route path="departments" element={<DepartmentManagementPage />} />
        <Route path="departments/new" element={<CreateDepartmentPage />} />
        <Route path="departments/:departmentId" element={<DepartmentDetailPage />} />
        <Route path="departments/:departmentId/edit" element={<CreateDepartmentPage />} />
        <Route path="departments/:departmentId/leadership" element={<DepartmentLeadershipPage />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="roles" element={<RolesPermissionsPage />} />
        <Route path="roles/permissions" element={<PermissionCataloguePage />} />
        <Route path="roles/configure" element={<RolePermissionConfigPage />} />
        <Route path="roles/assign" element={<ResponsibilityAssignmentPage />} />
        <Route path="roles/:roleId/permissions" element={<RolePermissionConfigPage />} />
        <Route path="academic-sessions" element={<AcademicSessionsPage />} />
        <Route path="academic-sessions/new" element={<CreateEditAcademicSessionPage />} />
        <Route path="academic-sessions/:sessionId" element={<AcademicSessionDetailPage />} />
        <Route path="academic-sessions/:sessionId/edit" element={<CreateEditAcademicSessionPage />} />
        <Route path="analytics" element={<AnalyticsReportsPage />} />
        <Route path="audit-logs" element={<AuditLogsPage />} />
        <Route path="settings" element={<SystemSettingsPage />} />
        <Route path="*" element={<ModuleUnavailablePage />} />
      </Route>
      <Route path="/dean" element={<DashboardLayout role="dean" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DeanDashboardPage />} />
        <Route path="departments" element={<DeanDepartmentsPage />} />
        <Route path="departments/:departmentId" element={<DeanDepartmentDetailPage />} />
        <Route path="reports" element={<DepartmentComparisonPage />} />
        <Route path="*" element={<ModuleUnavailablePage />} />
      </Route>
      <Route path="/chair" element={<DashboardLayout role="chairperson" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<ChairpersonDashboardPage />} />
        <Route path="faculty" element={<DepartmentFacultyPage />} />
        <Route path="faculty/new" element={<CreateEditFacultyMemberPage />} />
        <Route path="faculty/:memberId" element={<FacultyMemberDetailPage />} />
        <Route path="faculty/:memberId/edit" element={<CreateEditFacultyMemberPage />} />
        <Route path="students" element={<DepartmentStudentsPage />} />
        <Route path="students/new" element={<CreateEditStudentPage />} />
        <Route path="students/:studentId" element={<StudentDetailPage />} />
        <Route path="students/:studentId/edit" element={<CreateEditStudentPage />} />
        <Route path="programs" element={<AcademicProgramsPage />} />
        <Route path="programs/new" element={<CreateEditProgramPage />} />
        <Route path="programs/:programId" element={<ProgramDetailPage />} />
        <Route path="programs/:programId/edit" element={<CreateEditProgramPage />} />
        <Route path="courses" element={<CourseCataloguePage />} />
        <Route path="courses/:courseId" element={<CourseDetailPage />} />
        <Route path="allocation" element={<AiCourseAllocationPage />} />
        <Route path="allocation/compare/:courseId" element={<LecturerComparisonPage />} />
        <Route path="timetable" element={<TimetableOverviewPage />} />
        <Route path="timetable/builder" element={<TimetableBuilderPage />} />
        <Route path="timetable/availability" element={<TimetableAvailabilityPage />} />
        <Route path="timetable/conflicts" element={<TimetableConflictsPage />} />
        <Route path="timetable/resolution" element={<TimetableConflictResolutionPage />} />
        <Route path="timetable/publish" element={<TimetablePublishPage />} />
        <Route path="attendance" element={<AttendanceOverviewPage />} />
        <Route path="attendance/course" element={<CourseAttendanceRosterPage />} />
        <Route path="attendance/submission" element={<AttendanceSubmissionPage />} />
        <Route path="attendance/reports" element={<AttendanceReportsPage />} />
        <Route path="examinations" element={<ExaminationDashboardPage />} />
        <Route path="examinations/schedule" element={<ExaminationSchedulePage />} />
        <Route path="examinations/create" element={<CreateEditExaminationPage />} />
        <Route path="examinations/details" element={<ExaminationDetailPage />} />
        <Route path="examinations/reports" element={<ExaminationReportsPage />} />
        <Route path="results" element={<MarksEntryPage />} />
        <Route path="results/summary" element={<ResultSummaryPage />} />
        <Route path="results/submission" element={<ResultSubmissionPage />} />
        <Route path="results/review" element={<ResultReviewPage />} />
        <Route path="results/student" element={<StudentResultsPage />} />
        <Route path="dmc" element={<DmcDirectoryPage />} />
        <Route path="dmc/preview" element={<DmcPreviewPage />} />
        <Route path="dmc/workflow" element={<DmcApprovalWorkflowPage />} />
        <Route path="dmc/actions" element={<DmcApprovalActionsPage />} />
        <Route path="dmc/final" element={<FinalDmcPage />} />
        <Route path="documents" element={<DocumentDashboardPage />} />
        <Route path="documents/directory" element={<DocumentDirectoryPage />} />
        <Route path="documents/details" element={<DocumentDetailPage />} />
        <Route path="documents/inbox" element={<DocumentApprovalInboxPage />} />
        <Route path="documents/timeline" element={<DocumentApprovalTimelinePage />} />
        <Route path="*" element={<ModuleUnavailablePage />} />
      </Route>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
