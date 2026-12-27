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
import CreateEditFacultyMemberPage from './features/faculties/pages/CreateEditFacultyMemberPage';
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
        <Route path="faculty/:memberId/edit" element={<CreateEditFacultyMemberPage />} />
        <Route path="*" element={<ModuleUnavailablePage />} />
      </Route>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
