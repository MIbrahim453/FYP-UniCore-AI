/*
 * TEMPORARY MOCK DATA — Departmental Document Management & Approvals (Computer Science).
 * Isolated UI development data until the document workflow API contract is connected.
 * Do not present as live institutional governance records.
 */

export const MOCK_DOCUMENTS_DASHBOARD = {
  inboxCount: 4,
  kpis: [
    {
      id: 'total',
      label: 'Total Documents',
      value: '142',
      note: 'Fall 2026 academic cycle',
      noteClass: 'text-ink-muted',
      iconTone: 'primary',
    },
    {
      id: 'pending',
      label: 'Pending Approvals',
      value: '9',
      note: '4 awaiting Chairperson sign-off',
      noteClass: 'font-medium text-warning',
      iconTone: 'warning',
    },
    {
      id: 'approved',
      label: 'Approved Documents',
      value: '124',
      note: '87.3% completion rate',
      noteClass: 'font-medium text-success',
      iconTone: 'success',
    },
    {
      id: 'rejected',
      label: 'Rejected Documents',
      value: '9',
      note: 'Returned with revision notes',
      noteClass: 'text-ink-muted',
      iconTone: 'danger',
    },
  ],
  recentActivity: [
    {
      id: 'act-1',
      title: 'BSCS Curriculum Revision — AI & Systems Track (2026–2027)',
      detail: 'Endorsed by TGM (Dr. Tariq Mahmood) · Routed to Chairperson for Stage 3 approval',
      timestamp: 'Dec 11, 2026 · 10:15',
      tone: 'warning',
    },
    {
      id: 'act-2',
      title: 'CS-401 Final Examination Question Paper Moderation',
      detail: 'Digitally signed by Dean (Prof. Marcus Vance) · Final archive sealed',
      timestamp: 'Dec 10, 2026 · 16:40',
      tone: 'success',
    },
    {
      id: 'act-3',
      title: 'Faculty Sabbatical & Teaching Load Adjustment — Spring 2027',
      detail: 'Submitted by Dr. Nadia Qureshi · Pending Chairperson review',
      timestamp: 'Dec 10, 2026 · 11:20',
      tone: 'primary',
    },
    {
      id: 'act-4',
      title: 'HPC Lab Hardware Procurement Justification (Q4)',
      detail: 'Rejected by Chairperson · Missing vendor quote comparison matrix',
      timestamp: 'Dec 09, 2026 · 14:05',
      tone: 'danger',
    },
  ],
  pipelineStages: [
    {
      id: 'st-1',
      title: 'Stage 1 · TGM / Committee',
      subtitle: 'Initial academic verification',
      count: 3,
      tone: 'primary',
    },
    {
      id: 'st-2',
      title: 'Stage 2 · Chairperson (You)',
      subtitle: 'Departmental sign-off required',
      count: 4,
      tone: 'warning',
    },
    {
      id: 'st-3',
      title: 'Stage 3 · Dean / Executive',
      subtitle: 'Final institutional ratification',
      count: 2,
      tone: 'primary',
    },
  ],
};

export const DOCUMENT_STATUS_TONES = {
  Pending: 'warning',
  Approved: 'success',
  'In Review': 'primary',
  Rejected: 'danger',
};

export const MOCK_DOCUMENT_DIRECTORY = [
  {
    id: 'doc-084',
    docId: 'DOC-CS-2026-084',
    title: 'BSCS Curriculum Revision — AI & Systems Track',
    type: 'Curriculum Proposal',
    submittedBy: 'Dr. Tariq Mahmood',
    date: 'Dec 11, 2026',
    stage: 'Stage 2 · Chairperson',
    status: 'Pending',
  },
  {
    id: 'doc-083',
    docId: 'DOC-CS-2026-083',
    title: 'Faculty Sabbatical & Load Adjustment — Spring 2027',
    type: 'Faculty & HR Memo',
    submittedBy: 'Dr. Nadia Qureshi',
    date: 'Dec 10, 2026',
    stage: 'Stage 2 · Chairperson',
    status: 'Pending',
  },
  {
    id: 'doc-081',
    docId: 'DOC-CS-2026-081',
    title: 'CS-401 Final Examination Question Paper Moderation',
    type: 'Examination Moderation',
    submittedBy: 'Prof. Alan Sterling',
    date: 'Dec 08, 2026',
    stage: 'Completed / Sealed',
    status: 'Approved',
  },
  {
    id: 'doc-079',
    docId: 'DOC-CS-2026-079',
    title: 'MS Data Science Elective Catalog Update',
    type: 'Curriculum Proposal',
    submittedBy: 'Dr. Sanaullah Khan',
    date: 'Dec 06, 2026',
    stage: 'Stage 3 · Dean Sign-off',
    status: 'In Review',
  },
  {
    id: 'doc-076',
    docId: 'DOC-CS-2026-076',
    title: 'HPC Lab Hardware Procurement Justification (Q4)',
    type: 'Lab Procurement',
    submittedBy: 'Engr. Bilal Ahmed',
    date: 'Dec 04, 2026',
    stage: 'Returned at Stage 2',
    status: 'Rejected',
  },
];

export const MOCK_DOCUMENT_DETAIL = {
  docId: 'DOC-CS-2026-084',
  version: 'v2.1',
  statusLabel: 'Pending Chairperson Approval',
  title: 'BSCS Curriculum Revision — AI & Systems Track',
  pageInfo: 'Page 1 of 4 · Read-only',
  institutionHeader: 'UNICORE UNIVERSITY · SCHOOL OF ENGINEERING',
  proposalTitle: 'Department of Computer Science — Curriculum Proposal',
  refCode: 'CS-CUR-2026-084',
  metadata: [
    { label: 'Document ID', value: 'DOC-CS-2026-084', mono: true },
    { label: 'Category', value: 'Curriculum Proposal' },
    { label: 'Department', value: 'Computer Science' },
    { label: 'Submitted', value: 'Dec 11, 2026' },
    { label: 'Current Stage', value: 'Stage 2 · Chairperson' },
  ],
  submitter: {
    initials: 'TM',
    name: 'Dr. Tariq Mahmood',
    role: 'Associate Professor · TGM Chair',
  },
  attachments: [
    { id: 'att-1', filename: 'BSCS_2026_Curriculum_v2.pdf', size: '1.4 MB' },
    { id: 'att-2', filename: 'CLO_PLO_Mapping_Matrix.xlsx', size: '380 KB' },
  ],
  approvalSteps: [
    { id: 'as-1', label: '1. TGM Committee', status: 'Approved', tone: 'success' },
    { id: 'as-2', label: '2. Chairperson', status: 'Pending', tone: 'warning' },
    { id: 'as-3', label: '3. Dean Sign-off', status: 'Queued', tone: 'neutral', muted: true },
  ],
  initialComments: [
    {
      id: 'cm-1',
      author: 'Dr. Tariq Mahmood (TGM Chair)',
      timestamp: 'Dec 11, 2026 · 09:45',
      text: 'Syllabi and CLO-to-PLO mappings verified against HEC computing standards. Recommended for Chairperson approval.',
    },
    {
      id: 'cm-2',
      author: 'Dr. Sanaullah Khan (Co-Proposer)',
      timestamp: 'Dec 10, 2026 · 17:10',
      text: 'Attached updated lab rubric and reading list in v2.1.',
    },
  ],
};

export const INBOX_PRIORITY_TONES = {
  Urgent: 'danger',
  High: 'warning',
  Standard: 'primary',
};

export const MOCK_APPROVAL_INBOX = [
  {
    id: 'inb-1',
    title: 'BSCS Curriculum Revision — AI & Systems Track',
    subtext: 'Submitted by Dr. Tariq Mahmood · DOC-CS-2026-084',
    priority: 'Urgent',
    date: 'Dec 11, 2026',
    stage: 'Stage 2 · Chairperson',
  },
  {
    id: 'inb-2',
    title: 'Faculty Sabbatical & Load Adjustment — Spring 2027',
    subtext: 'Submitted by Dr. Nadia Qureshi · DOC-CS-2026-083',
    priority: 'High',
    date: 'Dec 10, 2026',
    stage: 'Stage 2 · Chairperson',
  },
  {
    id: 'inb-3',
    title: 'CS-308 Cloud Architecture Lab Safety & Quota Policy',
    subtext: 'Submitted by Engr. Bilal Ahmed · DOC-CS-2026-082',
    priority: 'Standard',
    date: 'Dec 09, 2026',
    stage: 'Stage 2 · Chairperson',
  },
  {
    id: 'inb-4',
    title: 'Visiting Lecturer Contract Renewal — Dr. Hamza Siddiqui',
    subtext: 'Submitted by CS Admin Office · DOC-CS-2026-080',
    priority: 'High',
    date: 'Dec 08, 2026',
    stage: 'Stage 2 · Chairperson',
  },
];
