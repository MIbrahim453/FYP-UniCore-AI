/*
 * TEMPORARY MOCK DATA — University Analytics & Reports.
 * Used only for isolated UI development until the analytics API contract
 * is connected. Do not present as live institutional statistics.
 */

export const MOCK_ANALYTICS_DATA = {
  kpis: [
    { id: 'ratio', label: 'Student-to-Faculty Ratio', value: '17.5 : 1', badge: { label: 'Within Benchmark', tone: 'success' } },
    { id: 'retention', label: 'First-Year Retention', value: '93.4%', badge: { label: '+1.8% YoY', tone: 'success' } },
    { id: 'fill', label: 'Course Fill Rate', value: '96.4%', badge: { label: 'Fall 2026', tone: 'primary' } },
    { id: 'dmc', label: 'Avg. DMC Turnaround', value: '2.1 Days', badge: { label: 'On Target', tone: 'success' } },
  ],
  enrollmentByFaculty: [
    { faculty: 'Engineering', students: 5480, colorKey: 'series1' },
    { faculty: 'Business', students: 4320, colorKey: 'series2' },
    { faculty: 'Sciences', students: 3910, colorKey: 'series2' },
    { faculty: 'Health', students: 3480, colorKey: 'series3' },
    { faculty: 'Computing', students: 3120, colorKey: 'ai' },
    { faculty: 'Humanities', students: 2640, colorKey: 'series3' },
  ],
  retentionTrend: [
    { year: '2022', retention: 89.2, graduation: 85.4 },
    { year: '2023', retention: 90.5, graduation: 86.8 },
    { year: '2024', retention: 91.4, graduation: 88.1 },
    { year: '2025', retention: 92.1, graduation: 89.5 },
    { year: '2026', retention: 93.4, graduation: 91.2 },
  ],
  reportLibrary: [
    {
      id: 'rep-1',
      name: 'University Enrollment & Headcount Summary',
      category: 'Enrollment',
      scope: 'University-wide',
      generated: 'Dec 10, 2026',
    },
    {
      id: 'rep-2',
      name: 'Accreditation Faculty Ratio & Workload Packet',
      category: 'Compliance',
      scope: 'All 8 Faculties',
      generated: 'Dec 08, 2026',
    },
    {
      id: 'rep-3',
      name: 'AI Course Allocation Audit & Override Report',
      category: 'AI Governance',
      scope: '42 Departments',
      generated: 'Dec 05, 2026',
    },
    {
      id: 'rep-4',
      name: 'DMC Sign-Off & Examination Turnaround Log',
      category: 'Examinations',
      scope: 'Registrar Office',
      generated: 'Dec 01, 2026',
    },
  ],
};
