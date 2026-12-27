/*
 * TEMPORARY MOCK DATA — Faculty Dean Department Comparison.
 * Used only for isolated UI development until the cross-department analytics
 * API contract is connected. Do not present as live institutional records.
 */

export const COMPARISON_TERMS = ['Fall 2026', 'Spring 2026', 'Fall 2025'];
export const COMPARISON_LEVELS = ['All Levels', 'Undergraduate', 'Graduate'];

export const MOCK_DEPARTMENT_COMPARISON = {
  enrollment: [
    { id: 'cs', name: 'Computer Science (CS)', headcount: 1840, barClass: 'bg-chart-1' },
    { id: 'ee', name: 'Electrical Engineering (EE)', headcount: 1290, barClass: 'bg-chart-2' },
    { id: 'me', name: 'Mechanical Engineering (ME)', headcount: 980, barClass: 'bg-chart-2' },
    { id: 'dsai', name: 'Data Science & AI (DSAI)', headcount: 640, barClass: 'bg-ai' },
  ],
  workload: [
    { id: 'ee', name: 'Electrical Engineering (EE)', hours: 15.4, label: '15.4 Cr Hrs (High)', barClass: 'bg-warning' },
    { id: 'cs', name: 'Computer Science (CS)', hours: 13.2, label: '13.2 Cr Hrs', barClass: 'bg-success' },
    { id: 'me', name: 'Mechanical Engineering (ME)', hours: 12.6, label: '12.6 Cr Hrs', barClass: 'bg-success' },
    { id: 'dsai', name: 'Data Science & AI (DSAI)', hours: 11.8, label: '11.8 Cr Hrs', barClass: 'bg-chart-2' },
  ],
  courses: [
    { id: 'cs', label: 'CS (34)', department: 'Computer Science', count: 34, colorKey: 'series1' },
    { id: 'ee', label: 'EE (28)', department: 'Electrical Engineering', count: 28, colorKey: 'series2' },
    { id: 'me', label: 'ME (22)', department: 'Mechanical Engineering', count: 22, colorKey: 'series2' },
    { id: 'dsai', label: 'DSAI (16)', department: 'Data Science & AI', count: 16, colorKey: 'ai' },
  ],
  performanceTrends: [
    { term: 'Spring 25', dsai: 91.2, cs: 90.0, ee: 87.4 },
    { term: 'Fall 25', dsai: 93.0, cs: 91.6, ee: 88.9 },
    { term: 'Spring 26', dsai: 94.6, cs: 93.0, ee: 90.0 },
    { term: 'Fall 26', dsai: 96.0, cs: 94.2, ee: 91.0 },
  ],
  summaryRows: [
    { id: 'cs', name: 'Computer Science (CS)', students: 1840, avgWorkload: '13.2 Cr Hrs', courses: 34, passRate: '94.2%' },
    { id: 'ee', name: 'Electrical Engineering (EE)', students: 1290, avgWorkload: '15.4 Cr Hrs', courses: 28, passRate: '91.0%' },
    { id: 'me', name: 'Mechanical Engineering (ME)', students: 980, avgWorkload: '12.6 Cr Hrs', courses: 22, passRate: '88.4%' },
    { id: 'dsai', name: 'Data Science & AI (DSAI)', students: 640, avgWorkload: '11.8 Cr Hrs', courses: 16, passRate: '96.0%' },
  ],
};
