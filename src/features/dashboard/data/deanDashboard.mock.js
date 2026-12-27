/*
 * TEMPORARY MOCK DATA — Faculty Dean Dashboard (School of Engineering).
 * Used only for isolated UI development until the faculty analytics API
 * contract is connected. Keyed by academic term id. Do not present as live data.
 */

export const MOCK_DEAN_DASHBOARD = {
  'fall-2026': {
    facultyName: 'School of Engineering',
    dmcPendingCount: 14,
    kpis: [
      { id: 'depts', label: 'Departments', value: '8', badge: { label: 'All Active', tone: 'success' } },
      { id: 'faculty', label: 'Faculty Members', value: '146', note: '92% Full-time' },
      { id: 'students', label: 'Total Students', value: '4,750', badge: { label: '+5.2% YoY', tone: 'success' } },
      { id: 'programs', label: 'Active Programs', value: '22', note: 'B.S., M.S., Ph.D.' },
      { id: 'submissions', label: 'Dept. Submissions', value: '7', badge: { label: 'Needs Review', tone: 'warning' } },
      { id: 'dmc', label: 'DMC Approvals', value: '14', badge: { label: 'Pending Sign-off', tone: 'primary' } },
    ],
    enrollment: [
      { name: 'Computer Science (CS)', headcount: 1840, barClass: 'bg-chart-1' },
      { name: 'Electrical Engineering (EE)', headcount: 1290, barClass: 'bg-chart-2' },
      { name: 'Mechanical Engineering (ME)', headcount: 980, barClass: 'bg-chart-3' },
      { name: 'Data Science & AI (DSAI)', headcount: 640, barClass: 'bg-ai' },
    ],
    performance: [
      { id: 'cs', label: 'CS (94%)', department: 'Computer Science', passRate: 94, colorKey: 'series1' },
      { id: 'ee', label: 'EE (91%)', department: 'Electrical Engineering', passRate: 91, colorKey: 'series2' },
      { id: 'me', label: 'ME (88%)', department: 'Mechanical Engineering', passRate: 88, colorKey: 'series2' },
      { id: 'dsai', label: 'DSAI (96%)', department: 'Data Science & AI', passRate: 96, colorKey: 'ai' },
    ],
    workload: [
      { id: 'optimal', label: 'Optimal Load (12–15 Cr Hrs)', count: 114, share: 78, barClass: 'bg-success' },
      { id: 'overloaded', label: 'Overloaded (>15 Cr Hrs)', count: 20, share: 14, barClass: 'bg-warning' },
      { id: 'under', label: 'Under-allocated (<12 Cr Hrs)', count: 12, share: 8, barClass: 'bg-primary' },
    ],
    activityTrends: {
      rangeLabel: 'Aug – Dec 2026',
      points: [
        { month: 'Aug', score: 62 },
        { month: 'Sep', score: 71 },
        { month: 'Oct', score: 79 },
        { month: 'Nov', score: 86 },
        { month: 'Dec', score: 94 },
      ],
    },
    pendingInbox: {
      awaitingCount: 7,
      items: [
        {
          id: 'pi-1',
          title: 'CS Fall 2026 DMC Batch (#DMC-402)',
          meta: 'Submitted by Dr. Elena Rostova · 184 Student Records',
          action: 'Approve',
          emphasis: true,
        },
        {
          id: 'pi-2',
          title: 'EE AI Course Allocation Plan',
          meta: 'Submitted by Prof. David K. Chen · 28 Sections',
          action: 'Review',
        },
      ],
    },
    notifications: [
      {
        id: 'dn-1',
        tone: 'warning',
        text: '3 Electrical Engineering lecturers exceed 15 credit hours.',
        time: 'Today, 10:15 AM',
      },
      {
        id: 'dn-2',
        tone: 'success',
        text: 'DSAI published Spring 2027 preliminary timetable.',
        time: 'Yesterday, 04:20 PM',
      },
    ],
    departmentStatus: [
      {
        id: 'ds-1',
        name: 'Computer Science (CS)',
        chairperson: 'Dr. Elena Rostova',
        students: 1840,
        workload: 'Balanced',
        workloadTone: 'success',
        status: 'Active',
      },
      {
        id: 'ds-2',
        name: 'Electrical Engineering (EE)',
        chairperson: 'Prof. David K. Chen',
        students: 1290,
        workload: '3 Overloaded',
        workloadTone: 'warning',
        status: 'Active',
      },
      {
        id: 'ds-3',
        name: 'Mechanical Engineering (ME)',
        chairperson: 'Dr. Marcus Vance',
        students: 980,
        workload: 'Balanced',
        workloadTone: 'success',
        status: 'Active',
      },
    ],
  },
};
