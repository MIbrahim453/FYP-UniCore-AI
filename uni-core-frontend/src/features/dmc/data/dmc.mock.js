/*
 * TEMPORARY MOCK DATA — Detailed Marks Certificate (DMC) management.
 * Isolated UI development data until the DMC API contract is connected.
 * Do not present as official issued certificates.
 */

export const DMC_GENERATION_TONES = { Generated: 'success', Draft: 'neutral' };

export const MOCK_DMC_DIRECTORY = [
  { id: 'dmc-1', name: 'Dina Al-Mansoor', rollNo: 'CS-2023-002', program: 'BS Computer Science', semester: 'Sem 5 (Fall 2026)', generation: 'Generated', approval: 'Pending Chairperson', approvalTone: 'warning', action: 'review' },
  { id: 'dmc-2', name: 'Lucas Fernandez', rollNo: 'CS-2023-009', program: 'BS Computer Science', semester: 'Sem 5 (Fall 2026)', generation: 'Generated', approval: 'Approved', approvalTone: 'success', action: 'final' },
  { id: 'dmc-3', name: 'Aisha Rahman', rollNo: 'CS-2022-015', program: 'BS Computer Science', semester: 'Sem 7 (Fall 2026)', generation: 'Generated', approval: 'Pending Dean', approvalTone: 'primary', action: 'workflow' },
  { id: 'dmc-4', name: 'Zainab Hassan', rollNo: 'CS-2023-017', program: 'BS Computer Science', semester: 'Sem 5 (Fall 2026)', generation: 'Draft', approval: 'Rejected', approvalTone: 'danger', action: 'reason' },
];

export const MOCK_DMC_DOCUMENT = {
  serial: 'UC-2026-CS-0412',
  student: [
    { label: 'Student Name', value: 'Dina Al-Mansoor' },
    { label: 'Roll Number', value: 'CS-2023-002' },
    { label: 'Registration ID', value: 'REG-2023-8814' },
    { label: 'Program', value: 'BS Computer Science' },
    { label: 'Department', value: 'Computer Science (DEPT-CS)' },
    { label: 'Semester', value: 'Fall 2026 · Semester 5' },
  ],
  courses: [
    { code: 'CS-301', name: 'Compiler Construction', credits: 3, marks: '82 / 100', grade: 'A-' },
    { code: 'CS-322', name: 'Human-AI Interaction', credits: 3, marks: '89 / 100', grade: 'A' },
    { code: 'CS-330', name: 'Operating Systems Lab', credits: 1, marks: '46 / 50', grade: 'A' },
    { code: 'CS-314', name: 'Software Engineering', credits: 3, marks: '78 / 100', grade: 'B+' },
  ],
  totals: { credits: '10', gpa: '3.72', cgpa: '3.68', standing: 'Good Standing' },
  signatures: [
    { id: 's1', step: '1. TGM Verification', person: 'Mr. Tariq Mahmood', status: 'Signed · Dec 09', tone: 'success' },
    { id: 's2', step: '2. Dean Approval', person: 'Dr. Marcus Vance', status: 'Signed · Dec 10', tone: 'success' },
    { id: 's3', step: '3. Chairperson Sign-off', person: 'Dr. Elena Rostova', status: 'Pending Signature', tone: 'warning', pending: true },
  ],
};

export const MOCK_DMC_WORKFLOW = [
  { id: 'w1', step: 1, title: 'Stage 1: TGM (Transcript & Grade Manager)', status: 'Approved', person: 'Mr. Tariq Mahmood', timestamp: 'Dec 09, 2026 · 14:22', signature: 'Digital Seal Verified (TGM-884)', comments: 'Course credit hours, marks, and GPA calculations verified against registrar ledger.' },
  { id: 'w2', step: 2, title: 'Stage 2: Dean (Faculty of Computing)', status: 'Approved', person: 'Dr. Marcus Vance', timestamp: 'Dec 10, 2026 · 11:05', signature: 'Digital Seal Verified (DEAN-102)', comments: 'Faculty-level academic audit complete. Forwarded to Department Chairperson.' },
  { id: 'w3', step: 3, title: 'Stage 3: Chairperson (Computer Science)', status: 'Pending', person: 'Dr. Elena Rostova', timestamp: 'Awaiting Action', signature: 'Signature Required', comments: 'Final departmental endorsement required to unlock official DMC download.' },
];

export const MOCK_DMC_HISTORY = [
  { id: 'ah1', who: 'Dean · Dr. Marcus Vance', detail: 'Dec 10, 2026 · 11:05 — Faculty audit verified.' },
  { id: 'ah2', who: 'TGM · Mr. Tariq Mahmood', detail: 'Dec 09, 2026 · 14:22 — Grades and GPA reconciled.' },
];

export const MOCK_FINAL_DMC = {
  studentName: 'Lucas Fernandez',
  rollNo: 'CS-2023-009',
  subtitle: 'Lucas Fernandez · CS-2023-009 · BS Computer Science · Fall 2026 (Sem 5)',
  creditsEarned: '16 / 16',
  semesterGpa: '3.89',
  cumulativeCgpa: '3.84',
  serialNo: 'UC-2026-CS-0389',
  auditTrail: [
    { id: 'at1', stage: '1. TGM', official: 'Mr. Tariq Mahmood', timestamp: 'Dec 08, 2026 · 09:40', seal: 'Signed (TGM-884)' },
    { id: 'at2', stage: '2. Dean', official: 'Dr. Marcus Vance', timestamp: 'Dec 09, 2026 · 15:18', seal: 'Signed (DEAN-102)' },
    { id: 'at3', stage: '3. Chairperson', official: 'Dr. Elena Rostova', timestamp: 'Dec 10, 2026 · 10:02', seal: 'Signed (CHAIR-04)' },
  ],
};
