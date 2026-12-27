import {
  Award,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  FileCheck,
  FileText,
  Folder,
  GraduationCap,
  Landmark,
  Layers,
  LayoutGrid,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { MOCK_FACULTIES } from '../features/faculties/data/faculties.mock';
import { MOCK_DEPARTMENTS } from '../features/departments/data/departments.mock';
import { MOCK_ACADEMIC_SESSIONS } from '../features/university/data/academicSessions.mock';

/*
 * Authenticated application navigation. Each item lists the roles allowed to
 * see it. UI visibility is a convenience only — backend APIs enforce access.
 */
export const APP_NAVIGATION = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    pageTitle: 'University Overview',
    path: '/admin/dashboard',
    icon: LayoutGrid,
    roles: ['super-admin'],
  },
  { id: 'university-profile', label: 'University Profile', path: '/admin/university-profile', icon: Landmark, roles: ['super-admin'] },
  {
    id: 'faculties',
    label: 'Faculties',
    pageTitle: 'Faculty Management',
    path: '/admin/faculties',
    icon: Building2,
    roles: ['super-admin'],
  },
  {
    id: 'departments',
    label: 'Departments',
    pageTitle: 'Department Management',
    path: '/admin/departments',
    icon: Layers,
    roles: ['super-admin'],
  },
  { id: 'users', label: 'User Management', path: '/admin/users', icon: Users, roles: ['super-admin'] },
  {
    id: 'roles',
    label: 'Roles & Permissions',
    pageTitle: 'Role Directory',
    path: '/admin/roles',
    icon: ShieldCheck,
    roles: ['super-admin'],
  },
  { id: 'academic-sessions', label: 'Academic Sessions', path: '/admin/academic-sessions', icon: CalendarDays, roles: ['super-admin'] },
  { id: 'analytics', label: 'Analytics & Reports', path: '/admin/analytics', icon: ChartColumn, roles: ['super-admin'] },
  { id: 'audit-logs', label: 'Audit Logs', path: '/admin/audit-logs', icon: FileText, roles: ['super-admin'] },
  { id: 'settings', label: 'Settings', path: '/admin/settings', icon: Settings, roles: ['super-admin'] },
  {
    id: 'dean-dashboard',
    label: 'Dashboard',
    pageTitle: 'Dean Dashboard',
    path: '/dean/dashboard',
    icon: LayoutGrid,
    roles: ['dean'],
  },
  { id: 'dean-faculty', label: 'My Faculty', path: '/dean/my-faculty', icon: Building2, roles: ['dean'] },
  { id: 'dean-departments', label: 'Departments', path: '/dean/departments', icon: Layers, roles: ['dean'] },
  { id: 'dean-members', label: 'Faculty Members', path: '/dean/faculty-members', icon: Users, roles: ['dean'] },
  { id: 'dean-programs', label: 'Academic Programs', path: '/dean/programs', icon: GraduationCap, roles: ['dean'] },
  { id: 'dean-courses', label: 'Courses', path: '/dean/courses', icon: BookOpen, roles: ['dean'] },
  { id: 'dean-dmc', label: 'DMC Approvals', path: '/dean/dmc-approvals', icon: FileCheck, roles: ['dean'] },
  {
    id: 'dean-reports',
    label: 'Reports',
    pageTitle: 'Department Comparison',
    path: '/dean/reports',
    icon: ChartColumn,
    roles: ['dean'],
  },
  { id: 'dean-notifications', label: 'Notifications', path: '/dean/notifications', icon: Bell, roles: ['dean'] },
  { id: 'dean-settings', label: 'Profile & Settings', path: '/dean/settings', icon: Settings, roles: ['dean'] },
  {
    id: 'chair-dashboard',
    label: 'Dashboard',
    pageTitle: 'Chairperson Dashboard',
    path: '/chair/dashboard',
    icon: LayoutGrid,
    roles: ['chairperson'],
  },
  {
    id: 'chair-faculty',
    label: 'Faculty',
    pageTitle: 'Faculty Directory',
    path: '/chair/faculty',
    icon: Users,
    roles: ['chairperson'],
  },
  { id: 'chair-students', label: 'Students', path: '/chair/students', icon: GraduationCap, roles: ['chairperson'] },
  { id: 'chair-programs', label: 'Academic Programs', path: '/chair/programs', icon: Layers, roles: ['chairperson'] },
  { id: 'chair-courses', label: 'Courses', path: '/chair/courses', icon: BookOpen, roles: ['chairperson'] },
  { id: 'chair-allocation', label: 'AI Course Allocation', path: '/chair/allocation', icon: Sparkles, roles: ['chairperson'] },
  { id: 'chair-timetable', label: 'Timetable', path: '/chair/timetable', icon: CalendarDays, roles: ['chairperson'] },
  { id: 'chair-attendance', label: 'Attendance', path: '/chair/attendance', icon: ClipboardCheck, roles: ['chairperson'] },
  { id: 'chair-exams', label: 'Examinations', path: '/chair/examinations', icon: FileText, roles: ['chairperson'] },
  { id: 'chair-results', label: 'Results', path: '/chair/results', icon: Award, roles: ['chairperson'] },
  { id: 'chair-dmc', label: 'DMC Management', path: '/chair/dmc', icon: FileCheck, roles: ['chairperson'] },
  { id: 'chair-documents', label: 'Documents', path: '/chair/documents', icon: Folder, roles: ['chairperson'] },
  { id: 'chair-reports', label: 'Reports', path: '/chair/reports', icon: ChartColumn, roles: ['chairperson'] },
  { id: 'chair-notifications', label: 'Notifications', path: '/chair/notifications', icon: Bell, roles: ['chairperson'] },
  { id: 'chair-settings', label: 'Settings', path: '/chair/settings', icon: Settings, roles: ['chairperson'] },
];

export function getNavigationForRole(role) {
  return APP_NAVIGATION.filter((item) => item.roles.includes(role));
}

export function findNavigationItem(items, pathname) {
  return items.find((item) => pathname === item.path || pathname.startsWith(`${item.path}/`));
}

const SUB_ROUTE_TITLES = [
  { pattern: /^\/admin\/faculties\/(new|[^/]+\/edit)$/, getLabel: () => 'Create / Edit Faculty' },
  {
    pattern: /^\/admin\/faculties\/([^/]+)$/,
    getLabel: (match) => MOCK_FACULTIES.find((item) => item.id === match[1])?.name ?? 'Faculty Details',
  },
  { pattern: /^\/admin\/departments\/new$/, getLabel: () => 'Create Department' },
  { pattern: /^\/admin\/departments\/[^/]+\/edit$/, getLabel: () => 'Edit Department' },
  {
    pattern: /^\/admin\/departments\/([^/]+)$/,
    getLabel: (match) => {
      const dept = MOCK_DEPARTMENTS.find((item) => item.id === match[1]);
      return dept ? `${dept.name} (${dept.code})` : 'Department Details';
    },
  },
];

export function buildBreadcrumbs(pathname, currentItem, user) {
  if (pathname === '/admin/roles/permissions') {
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: 'Roles & Permissions', to: '/admin/roles' },
      { label: 'Permission Catalogue' },
    ];
  }

  if (/^\/admin\/academic-sessions\/(new|[^/]+\/edit)$/.test(pathname)) {
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: 'Academic Sessions', to: '/admin/academic-sessions' },
      { label: 'Create / Edit Session' },
    ];
  }

  const sessionMatch = pathname.match(/^\/admin\/academic-sessions\/([^/]+)$/);
  if (sessionMatch) {
    const session = MOCK_ACADEMIC_SESSIONS.find((item) => item.id === sessionMatch[1]);
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: 'Academic Sessions', to: '/admin/academic-sessions' },
      { label: session?.shortLabel ?? session?.name ?? 'Session Details' },
    ];
  }

  if (pathname === '/admin/roles/assign') {
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: 'Role Directory', to: '/admin/roles' },
      { label: 'Responsibility Assignment' },
    ];
  }

  if (/^\/admin\/roles\/(configure|[^/]+\/permissions)$/.test(pathname)) {
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: 'Role Directory', to: '/admin/roles' },
      { label: 'Permission Configuration' },
    ];
  }

  const leadershipMatch = pathname.match(/^\/admin\/departments\/([^/]+)\/leadership$/);
  if (leadershipMatch) {
    const dept = MOCK_DEPARTMENTS.find((item) => item.id === leadershipMatch[1]);
    return [
      { label: 'UniCore', to: '/admin/dashboard' },
      { label: dept?.name ?? 'Department', to: `/admin/departments/${leadershipMatch[1]}` },
      { label: 'Leadership Assignment' },
    ];
  }

  for (const entry of SUB_ROUTE_TITLES) {
    const match = pathname.match(entry.pattern);
    if (match && currentItem) {
      return [
        { label: 'UniCore', to: '/admin/dashboard' },
        { label: currentItem.pageTitle ?? currentItem.label, to: currentItem.path },
        { label: entry.getLabel(match) },
      ];
    }
  }

  if (user.role === 'dean') {
    const deanDeptMatch = pathname.match(/^\/dean\/departments\/([^/]+)$/);
    if (deanDeptMatch) {
      const dept = MOCK_DEPARTMENTS.find((item) => item.id === deanDeptMatch[1]);
      return [
        { label: 'Departments', to: '/dean/departments' },
        { label: dept?.name ?? 'Department Details' },
      ];
    }

    return [
      { label: 'UniCore', to: '/dean/dashboard' },
      { label: user.scopeLabel ?? 'Faculty' },
      { label: currentItem?.pageTitle ?? currentItem?.label ?? 'Not found' },
    ];
  }

  if (user.role === 'chairperson') {
    if (/^\/chair\/faculty\/(new|[^/]+\/edit)$/.test(pathname)) {
      return [
        { label: 'Faculty Directory', to: '/chair/faculty' },
        { label: 'Add / Edit Faculty' },
      ];
    }

    return [
      { label: 'UniCore', to: '/chair/dashboard' },
      { label: user.scopeLabel ?? 'Department' },
      { label: currentItem?.pageTitle ?? currentItem?.label ?? 'Not found' },
    ];
  }

  return [
    { label: 'UniCore', to: '/admin/dashboard' },
    { label: user.roleLabel },
    { label: currentItem?.pageTitle ?? currentItem?.label ?? 'Not found' },
  ];
}
