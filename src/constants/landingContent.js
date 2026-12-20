import {
  BookOpen,
  BrainCircuit,
  Building,
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  Eye,
  FileCheck,
  GraduationCap,
  Landmark,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  Sparkles,
  UserCog,
  Users,
} from 'lucide-react';

/* Landing page copy. Capability descriptions only — no invented
   customers, statistics, certifications, or accuracy claims. */

export const LANDING_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'about', label: 'About' },
  { id: 'solution', label: 'Solution' },
  { id: 'contact', label: 'Contact' },
  { id: 'faq', label: 'FAQ' },
];

export const HERO_HIGHLIGHTS = [
  { icon: UserCog, title: 'Role-aware access', text: 'Scoped to faculty & department' },
  { icon: Sparkles, title: 'Advisory AI', text: 'Human approval on every decision' },
  { icon: ClipboardCheck, title: 'Traceable workflows', text: 'Status, timestamps & remarks' },
];

export const MODULE_TICKER = [
  'University structure',
  'Faculty directory',
  'Degree programs',
  'Curriculum versions',
  'AI course allocation',
  'Timetable scheduling',
  'Student records',
  'Attendance tracking',
  'Examinations & results',
  'Document approvals',
  'Role-aware analytics',
];

export const FEATURE_CARDS = [
  {
    icon: Building,
    title: 'University management',
    text: 'Model faculties, departments, and leadership assignments with configurable institutional titles.',
  },
  {
    icon: Users,
    title: 'Faculty management',
    text: 'Track qualifications, subject expertise, teaching availability, and approved workload capacity.',
  },
  {
    icon: GraduationCap,
    title: 'Academic programs',
    text: 'Manage degree programs, curriculum versions, course catalogs, and semester offerings without rewriting history.',
  },
  {
    icon: Sparkles,
    title: 'AI course allocation',
    text: 'Surface ranked, explainable lecturer recommendations that enforce hard constraints and wait for human sign-off.',
    ai: true,
  },
  {
    icon: CalendarDays,
    title: 'Timetable management',
    text: 'Build draft and published schedules by department, room, lecturer, or class with clear conflict warnings.',
  },
  {
    icon: FileCheck,
    title: 'Document approvals',
    text: 'Route academic documents through configurable approval stages with full remarks and version history.',
  },
  {
    icon: ClipboardCheck,
    title: 'Exams & results',
    text: 'Coordinate exam schedules, marks entry, review workflows, and protected result publication.',
  },
  {
    icon: ChartColumn,
    title: 'Role-aware analytics',
    text: 'Deliver scoped dashboards for leadership, deans, chairpersons, faculty, and students.',
  },
];

export const CORE_MODULES = FEATURE_CARDS.slice(0, 6);

export const ROLE_TIERS = [
  {
    id: 'super-admin',
    tier: 'top',
    tierLabel: 'Top tier · Institutional',
    icon: ShieldCheck,
    title: 'Super Admin',
    scope: 'University-wide governance',
    summary: 'Oversees institutional structure, faculties, departments, leadership assignments, global users, and policy configuration.',
    capabilities: [
      'Configure faculties, departments, and leadership assignments',
      'Manage global user directory and institutional roles',
      'Monitor university-wide academic operations and analytics',
    ],
  },
  {
    id: 'dean',
    tier: 'middle',
    tierLabel: 'Middle tier · Faculty',
    icon: Landmark,
    title: 'Dean',
    scope: 'Assigned faculty oversight',
    summary: 'Monitors all departments within the assigned faculty and handles approvals delegated by institutional policy.',
    capabilities: [
      'Review department comparisons, enrollment, and academic progress',
      'Act on faculty-level document and academic approval stages',
      'Coordinate with department chairpersons on resource planning',
    ],
  },
  {
    id: 'chairperson',
    tier: 'middle',
    tierLabel: 'Middle tier · Department',
    icon: Network,
    title: 'Chairperson',
    scope: 'Department operations',
    summary: 'Leads day-to-day departmental workflows including courses, AI-assisted lecturer allocation, timetables, and records.',
    capabilities: [
      'Review AI lecturer recommendations and confirm allocations',
      'Oversee department courses, timetables, and attendance',
      'Approve departmental documents and academic submissions',
    ],
  },
  {
    id: 'faculty',
    tier: 'operational',
    tierLabel: 'Operational tier · Teaching',
    icon: BookOpen,
    title: 'Faculty',
    scope: 'Assigned courses & teaching',
    summary: 'Manages assigned classes, session attendance, assessments, and teaching-related workflows.',
    capabilities: [
      'View assigned courses, timetables, and class rosters',
      'Record session attendance and enter assessment marks',
      'Submit results for departmental review and approval',
    ],
  },
  {
    id: 'student',
    tier: 'operational',
    tierLabel: 'Operational tier · Self-service',
    icon: GraduationCap,
    title: 'Students & alumni',
    scope: 'Personal academic records',
    summary: 'Accesses personal enrolled courses, schedules, attendance, published results, and approved documents.',
    capabilities: [
      'View personal timetable, enrolled courses, and attendance',
      'Inspect published results and academic progression',
      'Access approved documents and consented alumni engagement',
    ],
  },
];

export const ARCHITECTURAL_PILLARS = [
  {
    icon: Building,
    title: 'Centralized multi-department operations',
    text: 'Connects university, faculty, and department workflows in one platform so academic records and schedules share a single source of truth.',
  },
  {
    icon: ShieldCheck,
    title: 'Configurable governance & scope isolation',
    text: 'Follows Super Admin → Dean → Chairperson → Operational Users with configurable titles and backend-enforced faculty and department permissions.',
  },
  {
    icon: BrainCircuit,
    title: 'Human-in-the-loop AI assistance',
    text: 'Provides advisory lecturer allocation and academic analytics with clear explanations, always requiring explicit human review and approval.',
    ai: true,
  },
  {
    icon: ClipboardCheck,
    title: 'End-to-end traceability',
    text: 'Preserves approval timelines, responsible reviewers, timestamps, remarks, and versioned documents across every consequential workflow.',
  },
];

export const ALLOCATION_STEPS = [
  {
    step: '01',
    icon: CalendarDays,
    tag: 'Department scope',
    title: 'Select session & department',
    text: 'Choose the active academic session, semester, and departmental context along with the courses to be allocated.',
  },
  {
    step: '02',
    icon: Lock,
    tag: 'Hard constraint',
    title: 'Verify hard eligibility constraints',
    text: 'Check lecturer availability, approved shift, existing commitments, and remaining teaching capacity. Mandatory failures are never marked eligible.',
  },
  {
    step: '03',
    icon: Sparkles,
    tag: 'Advisory AI',
    title: 'Generate advisory AI rankings',
    text: 'Surface ranked eligible candidates based on subject expertise and workload balance, with clear reasons a reviewer can inspect.',
    ai: true,
  },
  {
    step: '04',
    icon: UserCog,
    tag: 'Human approval',
    title: 'Human review & manual override',
    text: 'An authorised chairperson or administrator accepts a recommendation or manually assigns another eligible lecturer.',
  },
  {
    step: '05',
    icon: ClipboardCheck,
    tag: 'Audit trail',
    title: 'Validate & record allocation',
    text: 'Validate the proposed assignment against conflicts and save the final allocation with traceable status and timestamp.',
  },
];

export const VALUE_STRIP = [
  {
    icon: Layers,
    label: 'Centralised',
    title: 'Unified academic platform',
    text: 'Faculties, departments, and records in one system.',
  },
  {
    icon: ShieldCheck,
    label: 'Role-scoped',
    title: 'Permission-aware access',
    text: 'Backend-enforced scope for every institutional role.',
  },
  {
    icon: Sparkles,
    label: 'Advisory AI',
    title: 'Human-in-the-loop',
    text: 'Explainable recommendations, never silent automation.',
  },
  {
    icon: Eye,
    label: 'Traceable',
    title: 'Auditable approvals',
    text: 'Visible history, reviewers, timestamps, and remarks.',
  },
];

export const CONTACT_ROLES = [
  'University leadership',
  'Administrative staff',
  'Faculty member',
  'IT / systems team',
  'Other',
];

export const FAQ_ITEMS = [
  {
    question: 'What is UniCore?',
    answer:
      'UniCore is an AI-powered, multi-department university management system. It centralises academic and administrative operations — from organisational structure and faculty management to courses, timetables, examinations, results, and document approvals.',
  },
  {
    question: 'Who uses UniCore?',
    answer:
      'University leadership, administrative and department staff, faculty members, students, and alumni. Each person signs in to a role-aware experience that reflects their organisational scope, following the hierarchy Super Admin → Dean → Chairperson → operational users.',
  },
  {
    question: 'Does the AI make final decisions?',
    answer:
      'No. AI recommendations — such as lecturer allocation suggestions — are advisory. They explain why a candidate is ranked, never mark a lecturer as eligible when a mandatory constraint fails, and always require confirmation from an authorised administrator.',
  },
  {
    question: 'Can approval chains match our institution’s policy?',
    answer:
      'Yes. Approval stages and titles are driven by workflow configuration rather than hard-coded into the interface. For example, a document chain such as TGM → Dean → Chairperson can be adopted or adjusted to your institution’s confirmed policy.',
  },
  {
    question: 'How is access to records controlled?',
    answer:
      'Navigation and actions are shown according to role and assignment, and the backend enforces permissions, faculty and department scope, and record ownership. Hiding a button is never treated as the only safeguard.',
  },
  {
    question: 'Are historical academic records preserved?',
    answer:
      'Yes. Curriculum versions are kept separately, so changes to a current program do not silently rewrite past academic history. Published results are protected and corrections follow a controlled amendment workflow.',
  },
  {
    question: 'Does UniCore work on tablets, phones, and in dark mode?',
    answer:
      'Administrative work is desktop-first, but important workflows remain usable on tablets and mobile screens. Both light and dark themes are supported throughout the product.',
  },
];
