/*
 * TEMPORARY MOCK DATA — Chairperson Dashboard (Department of Computer Science).
 * Used only for isolated UI development until the department analytics API
 * contract is connected. Keyed by academic term id. Do not present as live data.
 */

export const MOCK_CHAIR_DASHBOARD = {
  'fall-2026': {
    departmentName: 'Department of Computer Science',
    kpis: [
      { id: 'faculty', label: 'Total Faculty', value: '48', note: '45 Active · 3 Leave' },
      { id: 'students', label: 'Total Students', value: '1,840', badge: { label: '+6.4% YoY', tone: 'success' } },
      { id: 'courses', label: 'Active Courses', value: '34', note: '62 Lecture Sections' },
      { id: 'allocation', label: 'Allocation Progress', value: '91%', badge: { label: 'AI Assisted', tone: 'primary' } },
      { id: 'pending-alloc', label: 'Pending Allocations', value: '3', badge: { label: 'Awaiting Match', tone: 'warning' } },
      { id: 'conflicts', label: 'Timetable Conflicts', value: '2', badge: { label: 'Room Overlap', tone: 'danger' } },
      { id: 'dmcs', label: 'Pending DMCs', value: '4', badge: { label: 'Ready for Sign-off', tone: 'warning' } },
      { id: 'attendance', label: 'Attendance Overview', value: '92.4%', badge: { label: 'Above 85% Target', tone: 'success' } },
    ],
    workloadTotalLabel: '48 Faculty',
    workload: [
      { id: 'optimal', label: 'Optimal Load (12–15 Cr Hrs)', count: 39, share: 81, barClass: 'bg-success' },
      { id: 'overloaded', label: 'Overloaded (>15 Cr Hrs)', count: 6, share: 13, barClass: 'bg-warning' },
      { id: 'under', label: 'Under-allocated (<12 Cr Hrs)', count: 3, share: 6, barClass: 'bg-primary' },
    ],
    allocationTotalLabel: '34 Courses',
    allocationDistribution: [
      { id: 'ai-approved', label: 'AI-Matched & Approved', count: 28, share: 82, barClass: 'bg-ai' },
      { id: 'manual', label: 'Manual Chair Override', count: 3, share: 9, barClass: 'bg-chart-2' },
      { id: 'pending', label: 'Pending Assignment', count: 3, share: 9, barClass: 'bg-warning' },
    ],
    enrollmentTrend: {
      rangeLabel: '2024 – 2026',
      points: [
        { term: 'Fall 24', headcount: 1580 },
        { term: 'Spr 25', headcount: 1640 },
        { term: 'Fall 25', headcount: 1710 },
        { term: 'Spr 26', headcount: 1775 },
        { term: 'Fall 26', headcount: 1840 },
      ],
    },
    attendanceTrend: {
      points: [
        { week: 'W1 (91%)', rate: 91 },
        { week: 'W4 (93%)', rate: 93 },
        { week: 'W7 (89%)', rate: 89 },
        { week: 'W10 (92%)', rate: 92 },
        { week: 'W12 (94%)', rate: 94 },
      ],
    },
    todayActivities: [
      {
        id: 'ta-1',
        title: 'CS-301 Operating Systems (Lab B)',
        meta: 'Dr. Alan Mercer · 09:30 AM – 11:00 AM',
        status: 'In Progress',
        tone: 'success',
      },
      {
        id: 'ta-2',
        title: 'CS-412 Midterm Practical Review',
        meta: 'Dr. Nadia Farouk · 02:00 PM – 03:30 PM',
        status: 'Scheduled',
        tone: 'primary',
      },
    ],
    pendingTasks: [
      {
        id: 'pt-1',
        title: 'Resolve 2 Timetable Room Conflicts',
        meta: 'Turing Hall 204 double-booked on Thu 10:00 AM',
        action: 'Resolve',
        emphasis: false,
      },
      {
        id: 'pt-2',
        title: 'Approve 4 Pending DMC Batches',
        meta: 'B.S. CS Semester 5 & 7 grade sheets ready',
        action: 'Review',
        emphasis: true,
      },
    ],
    recentFacultyActivities: [
      {
        id: 'rfa-1',
        tone: 'success',
        text: 'Dr. Alan Mercer submitted final grades for CS-301 (164 students).',
        time: 'Today, 10:05 AM',
      },
      {
        id: 'rfa-2',
        tone: 'primary',
        text: "Prof. Liam O'Connor uploaded Spring 2027 syllabus for CS-445.",
        time: 'Yesterday, 03:45 PM',
      },
    ],
    alerts: [
      {
        id: 'al-1',
        tone: 'danger',
        text: '2 timetable room conflicts require resolution before Monday.',
      },
      {
        id: 'al-2',
        tone: 'warning',
        text: '18 students in CS-204 fell below the 75% attendance threshold.',
      },
    ],
  },
};
