/*
 * TEMPORARY MOCK DATA — University Profile.
 * Used only for isolated UI development until the university profile API
 * contract is connected. Do not present as live institutional records.
 */

export const MOCK_UNIVERSITY_PROFILE = {
  name: 'Northbridge University',
  shortName: 'Northbridge Univ.',
  code: 'NBU-001',
  establishedYear: 1958,
  institutionType: 'Public Research University',
  accreditationStatus: 'Accredited',
  accreditationBody: 'Higher Education Commission & ABET',
  accreditationValidThrough: '2030',
  officialDomain: 'northbridge.edu',
  registrarEmail: 'registrar@northbridge.edu',
  phone: '+1 (415) 890-4000',
  website: 'https://www.northbridge.edu',
  address: '100 University Avenue, Northbridge, CA 94107',
  mission:
    'Northbridge University advances interdisciplinary research, undergraduate and graduate scholarship, and transparent multi-department academic governance.',
  metrics: [
    { label: 'Faculties', value: '8' },
    { label: 'Departments', value: '42' },
    { label: 'Campuses', value: '3' },
    { label: 'Enrolled Students', value: '24,892' },
  ],
  campuses: [
    {
      id: 'c-1',
      name: 'Main Campus',
      address: '100 University Ave, Northbridge',
      units: '5 Faculties · 26 Departments',
      status: 'Active',
    },
    {
      id: 'c-2',
      name: 'North Science Park',
      address: '450 Innovation Blvd, Northbridge',
      units: '2 Faculties · 11 Departments',
      status: 'Active',
    },
    {
      id: 'c-3',
      name: 'Downtown Medical',
      address: '820 Civic Health Plaza, Northbridge',
      units: '1 Faculty · 5 Departments',
      status: 'Active',
    },
  ],
  leadership: [
    { id: 'l-1', role: 'Super Admin / Provost Office', name: 'Dr. A. Pendelton', email: 'provost@northbridge.edu' },
    { id: 'l-2', role: 'Academic Registrar', name: 'Ms. Catherine Brooks', email: 'registrar@northbridge.edu' },
    { id: 'l-3', role: 'Examination Controller', name: 'Dr. Hassan Al-Mansoor', email: 'exams@northbridge.edu' },
  ],
};
