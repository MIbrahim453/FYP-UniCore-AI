import { Building2, CalendarDays, FileClock, GraduationCap, Layers, Users } from 'lucide-react';

/*
 * TEMPORARY MOCK DATA — Super Admin university overview.
 * Used only for isolated UI development until the analytics / dashboard API
 * contract exists. Keyed by academic term id. Never present as live data.
 */
export const MOCK_SUPER_ADMIN_DASHBOARD = {
  'fall-2026': {
    stats: [
      { id: 'faculties', label: 'Total Faculties', value: '8', badge: { label: 'All Campuses', tone: 'primary' }, icon: Building2 },
      { id: 'departments', label: 'Total Departments', value: '42', badge: { label: '+2 This Year', tone: 'success' }, icon: Layers },
      { id: 'faculty-members', label: 'Total Faculty Members', value: '1,420', badge: { label: '94% Staffed', tone: 'success' }, icon: Users },
      { id: 'students', label: 'Total Students', value: '24,892', badge: { label: '+4.2% YoY', tone: 'success' }, icon: GraduationCap },
      { id: 'sessions', label: 'Active Academic Sessions', value: '3', badge: { label: 'Fall 2026 Primary', tone: 'primary' }, icon: CalendarDays },
      {
        id: 'approvals',
        label: 'Pending Approvals',
        value: '18',
        badge: { label: '4 Urgent', tone: 'warning' },
        icon: FileClock,
        iconTone: 'warning',
      },
    ],
    enrollment: {
      subtitle: '5-year headcount growth (Fall 2022 – Fall 2026)',
      growthLabel: '+21.9% 5Y',
      points: [
        { term: 'Fall 22', headcount: 20420 },
        { term: 'Fall 23', headcount: 21350 },
        { term: 'Fall 24', headcount: 22310 },
        { term: 'Fall 25', headcount: 23640 },
        { term: 'Fall 26', headcount: 24892 },
      ],
    },
    facultyDistribution: {
      total: 1420,
      subtitle: '1,420 active teaching & research staff',
      segments: [
        { id: 'tenured', label: 'Tenured', count: 738, share: 52, color: 'series1' },
        { id: 'tenure-track', label: 'Tenure-Track', count: 369, share: 26, color: 'series2' },
        { id: 'adjunct', label: 'Adjunct & Visiting', count: 313, share: 22, color: 'series3' },
      ],
    },
    departments: [
      { name: 'Computer Science', headcount: 1840 },
      { name: 'Electrical Engineering', headcount: 1290 },
      { name: 'Applied Economics', headcount: 1120 },
      { name: 'Mechanical Engineering', headcount: 980 },
    ],
    readiness: [
      { id: 'course-fill', label: 'Course Fill Rate', value: '96.4%' },
      { id: 'syllabus', label: 'Syllabus Sign-off', value: '89.0%' },
      { id: 'timetable', label: 'Timetable Fit', value: '98.2%', tone: 'primary' },
      { id: 'ai-load', label: 'AI Load Balance', value: '94.8%', tone: 'ai' },
    ],
    pendingActions: {
      openCount: 18,
      items: [
        {
          id: 'pa-1',
          title: 'Approve Fall 2026 Adjunct Hiring Cap',
          meta: 'School of Engineering · Requested by Dean R. Kapor',
          action: 'Review',
          emphasis: true,
        },
        {
          id: 'pa-2',
          title: 'Publish Spring 2027 Academic Calendar',
          meta: 'Registrar Office · 2 term dates awaiting final lock',
          action: 'Inspect',
        },
        {
          id: 'pa-3',
          title: 'Review AI Course Load Exception (CS-210)',
          meta: 'Computer Science · Overload detected (+1 credit hr)',
          action: 'Resolve',
        },
      ],
    },
    recentDepartments: [
      { id: 'rd-1', name: 'Data Science & AI', faculty: 'Engineering', status: 'Active' },
      { id: 'rd-2', name: 'Bioinformatics', faculty: 'Natural Sciences', status: 'Active' },
      { id: 'rd-3', name: 'Quantitative Finance', faculty: 'Economics', status: 'Onboarding' },
    ],
    activities: [
      {
        id: 'ac-1',
        type: 'assignment',
        before: 'Assigned ',
        highlight: 'Dr. Elena Rostova',
        after: ' as Chair of Computer Science.',
        actor: 'Dr. A. Pendelton',
        time: 'Today, 09:42 AM',
      },
      {
        id: 'ac-2',
        type: 'security',
        before: 'Updated RBAC policy for ',
        highlight: 'Examination Controller',
        after: ' role.',
        actor: 'Security Admin',
        time: 'Yesterday, 4:15 PM',
      },
      {
        id: 'ac-3',
        type: 'ai',
        before: 'Published AI Timetable & Room Allocation batch for ',
        highlight: 'Fall 2026',
        after: '.',
        actor: 'Provost Office',
        time: 'Dec 08, 2026',
      },
    ],
  },
};
