# UniCore Frontend --- Agent Instructions

> **Purpose:** This file is the persistent frontend context for any AI
> coding agent working on UniCore. Read it before planning, creating,
> editing, or refactoring frontend code. Treat it as the frontend source
> of truth unless a newer explicit project decision or an approved
> product requirement overrides it.

------------------------------------------------------------------------

## 1. Product Context

**UniCore** is an AI-powered, multi-department university management
system. It centralizes university academic and administrative operations
across faculties and departments.

The frontend must feel like a real institutional product: reliable,
structured, professional, accessible, and efficient for daily use by
university administrators, faculty members, students, and alumni. It is
not a generic admin dashboard template and must not look like a basic
CRUD university project.

The proposed organizational hierarchy is:

**Super Admin → Dean → Chairperson → Operational Users**

Operational users include faculty members, department staff, students,
and alumni. Institutional titles and delegated authority may be
configurable. Do not hard-code assumptions that every university uses
exactly the same titles or approval structure.

### Product principles

1.  **Role-aware experience:** navigation, dashboards, actions, and data
    must reflect the signed-in user's role and organizational scope.
2.  **Workflow-first design:** screens should help users complete real
    academic and administrative tasks, not merely display database
    records.
3.  **Human approval for consequential actions:** AI recommendations
    support decisions; they do not silently allocate lecturers, approve
    documents, publish results, or make other authoritative decisions.
4.  **Traceability:** approval history, status, timestamps, responsible
    users, and remarks must be visible where relevant.
5.  **Consistency:** common patterns for tables, filters, forms,
    dialogs, status indicators, and page layouts should be reused.
6.  **Responsive usability:** administrative work is desktop-first, but
    important workflows must remain usable on tablets and mobile
    screens.
7.  **Data clarity:** present complex university data in a readable
    hierarchy. Avoid unnecessary visual decoration.

------------------------------------------------------------------------

## 2. Approved Frontend Design Decisions

These decisions have already been selected. Do not repeatedly ask the
project owner to choose them.

  -----------------------------------------------------------------------
  Area                                Decision
  ----------------------------------- -----------------------------------
  Frontend framework                  React JS

  Language                            JavaScript only

  Styling                             Tailwind CSS

  Motion libraries                    GSAP and Framer Motion

  Charts                              A charting library for dashboards
                                      and analytics

  Theme                               Both light and dark themes

  Visual direction                    Enterprise / professional

  Application sidebar                 Collapsible

  Public website                      Yes, include a public landing page

  Product                             UniCore, AI-powered
                                      multi-department university
                                      management system
  -----------------------------------------------------------------------

### Important implementation rules

-   Use **JavaScript**, not TypeScript. Do not introduce `.ts` or `.tsx`
    files.
-   Use React components and hooks. Keep components focused and
    reusable.
-   Use Tailwind CSS for styling. Avoid adding another styling system
    unless explicitly approved.
-   Use GSAP and Framer Motion selectively. They are complementary
    tools, not a reason to animate every element.
-   Use the selected chart library consistently. Do not mix multiple
    charting libraries without a clear requirement.
-   Support light and dark themes from the beginning. Do not build a
    light-only interface and postpone theming.
-   Keep the sidebar collapsible on desktop and provide a suitable
    mobile navigation pattern.
-   The public landing page and authenticated application are distinct
    experiences, but they must share the same visual identity.

If the repository already contains a configured library or established
convention, inspect and reuse it before installing or replacing
dependencies. Do not make unnecessary package changes.

------------------------------------------------------------------------

## 3. Visual Design System

### 3.1 Overall visual language

Use a restrained enterprise visual style:

-   Clean page composition with clear information hierarchy.
-   Neutral surfaces and backgrounds.
-   Strong, readable typography.
-   Consistent spacing and alignment.
-   Subtle borders and restrained shadows.
-   Clear primary actions and secondary actions.
-   Compact but comfortable data tables.
-   Status colors used consistently and meaningfully.
-   Limited use of gradients, decorative shapes, and oversized
    illustrations.

The interface should communicate trust, organization, and institutional
credibility. Avoid a flashy startup landing-page aesthetic inside the
management application.

### 3.2 Color and themes

Create centralized design tokens or theme variables rather than
scattering color values throughout components.

Both themes must cover:

-   Page background
-   Sidebar and navigation surfaces
-   Cards and elevated surfaces
-   Primary and secondary text
-   Muted text
-   Borders and dividers
-   Inputs and placeholders
-   Hover, focus, selected, and disabled states
-   Tables and table headers
-   Dialogs, dropdowns, and popovers
-   Charts and chart tooltips
-   Status indicators

Use semantic status colors consistently:

-   Success / approved / active
-   Warning / pending / needs attention
-   Danger / rejected / failed / destructive
-   Informational / in progress
-   Neutral / draft / inactive

Do not rely on color alone to communicate a status. Pair color with text
and, where useful, an icon.

Dark mode must be deliberately designed. Do not simply invert the light
theme or use pure black backgrounds everywhere. Check text contrast,
borders, chart readability, overlays, and disabled controls in both
themes.

### 3.3 Typography

Use a clean, highly readable sans-serif font. Establish a consistent
type scale for:

-   Page title
-   Page description
-   Section heading
-   Card heading
-   Body text
-   Labels and helper text
-   Table content
-   Metadata and timestamps

Avoid excessive font sizes, heavy font weights, all-caps labels, and
long blocks of tiny text. Use tabular numerals for metrics where the
chosen font supports them.

### 3.4 Spacing, shape, and elevation

Define reusable spacing, radius, border, and shadow conventions. Use a
consistent rhythm across pages.

-   Prefer subtle rounded corners over excessively rounded pill-shaped
    cards.
-   Reserve pill shapes mainly for compact status badges and small
    controls.
-   Use shadows to establish hierarchy, not as decoration.
-   Avoid nesting too many cards inside other cards.
-   Keep content aligned to a consistent page container.

### 3.5 Icons

Use one consistent icon family throughout the product. Icons should
clarify navigation or actions, not decorate every heading. Provide
accessible labels or tooltips for icon-only buttons.

------------------------------------------------------------------------

## 4. Application Shell and Navigation

The authenticated application should use a consistent shell.

### Desktop shell

-   Collapsible left sidebar.
-   Main content area with a clear page header.
-   Header actions for relevant global functions, such as notifications,
    theme switching, and account/profile access.
-   Breadcrumbs where they help users understand deep navigation.
-   Main content with consistent horizontal padding and responsive
    width.
-   Sidebar state should be visually clear: expanded, collapsed, active
    item, hover, and disabled.

When collapsed, show recognizable icons and tooltips. Do not make users
guess what an icon means.

### Mobile and tablet

-   Replace the desktop sidebar with a mobile navigation drawer or an
    equally clear compact pattern.
-   Ensure tables, forms, dialogs, and navigation remain usable on
    smaller screens.
-   Avoid horizontal overflow. If a data table genuinely needs
    horizontal scrolling, make that behavior intentional and visible.
-   Keep important actions reachable without requiring precise pointer
    interactions.

### Role-aware navigation

Do not show every module to every user. Build navigation from the user's
permissions and organizational assignment.

Proposed role scopes:

-   **Super Admin:** university-wide configuration, faculties,
    departments, leadership assignments, global users, policies, and
    oversight.
-   **Dean:** assigned faculty oversight, department monitoring, and
    approvals delegated by institutional policy.
-   **Chairperson:** assigned department operations, faculty, courses,
    allocations, academic records, and departmental approvals.
-   **Faculty member:** assigned courses, class sessions, attendance,
    assessments, and teaching-related tasks.
-   **Department staff:** only explicitly assigned administrative
    functions.
-   **Student:** own profile, enrolled courses, timetable, attendance,
    results, and approved documents.
-   **Alumni:** own graduate profile, career information, and permitted
    engagement features.

Role alone is not enough. UI visibility is a convenience, not
authorization. Backend APIs must enforce permissions, faculty scope,
department scope, assigned responsibility, and record ownership.

------------------------------------------------------------------------

## 5. Frontend Route and Screen Plan

Use the repository's existing routing solution if one is already
configured. Do not introduce a router or restructure routes before
inspecting the project.

The following is the product-level screen plan. Exact route strings can
follow the repository's naming conventions.

### 5.1 Public website

Create a public-facing landing experience for UniCore.

Expected sections:

1.  **Navigation:** UniCore identity, product overview, features,
    modules, contact/about links, and sign-in action.
2.  **Hero:** concise explanation of the platform and a clear call to
    action.
3.  **Platform overview:** explain how UniCore connects university-level
    and department-level operations.
4.  **Core capabilities:** academic management, faculty management,
    course allocation, timetable, student records, attendance,
    examinations, results, documents, and analytics.
5.  **AI assistance:** explain AI-supported recommendations and
    analytics while emphasizing human review and approval.
6.  **Workflow visibility:** show how tasks and approvals move through
    authorized roles.
7.  **Benefits:** centralization, accountability, visibility, and
    reduced manual coordination. Do not claim measured improvements
    unless supported by project evaluation.
8.  **Footer:** relevant links and project/contact information.

The landing page must be responsive and visually consistent with the
application. Do not invent customer logos, university partnerships,
testimonials, statistics, or compliance certifications.

### 5.2 Authentication

-   Sign in
-   Forgot password / password reset, if supported by the backend
-   Account activation or invitation flow, if supported
-   Unauthorized / access denied
-   Session-expired handling

The login page should be professional and simple. Do not imply that a
user can self-register if accounts are created by authorized university
administrators.

### 5.3 Shared authenticated screens

-   Role-specific dashboard
-   Profile and account settings
-   Notifications center
-   Search, where supported
-   Help / guidance area, if included
-   Access denied and not-found states

### 5.4 University and user administration

-   University overview and organizational structure
-   Faculty list, details, create/edit
-   Department list, details, create/edit
-   Dean and Chairperson assignments
-   User directory
-   User details and account status
-   Role and permission assignment, within authorized scope

The hierarchy should be understandable visually. Use parent-child
relationships and contextual breadcrumbs where useful.

### 5.5 Faculty management

-   Faculty directory
-   Faculty member profile
-   Qualifications and expertise
-   Employment / department information
-   Teaching interests and availability, where collected
-   Workload and course assignment overview
-   Account and assignment status

Do not expose sensitive staff information to roles that are not
authorized to view it.

### 5.6 Academic program and course management

-   Degree program directory
-   Program details
-   Curriculum versions
-   Semester / academic session management
-   Course catalog
-   Course details
-   Prerequisites and credit information
-   Course offerings for a semester
-   Course enrollment / student-course lists, according to permissions

Preserve historical curriculum and academic records. Changes to a
current program must not silently rewrite past academic history.

### 5.7 AI-assisted lecturer allocation

This is a key UniCore workflow and deserves a carefully designed
multi-step interface.

Expected experience:

1.  Select academic session / semester and department context.
2.  Select the courses to be allocated.
3.  Review course requirements and lecturer eligibility.
4.  Display approved teaching capacity and remaining capacity.
5.  Request or display AI-generated lecturer recommendations.
6.  Show ranked candidates with understandable reasons and relevant
    factors.
7.  Clearly show hard-constraint failures, conflicts, and warnings.
8.  Allow an authorized administrator to accept a recommendation or
    manually assign an eligible lecturer.
9.  Validate the proposed allocation before confirmation.
10. Show the final allocation summary and its status.

Recommendation factors may include:

-   Subject expertise
-   Lecturer availability
-   Approved shift
-   Existing teaching commitments
-   Workload balance
-   Approved course capacity

The UI must distinguish **hard eligibility constraints** from **ranking
preferences**. Never present a lecturer as eligible if a mandatory
constraint fails.

AI recommendations must be explainable enough for a human reviewer to
understand why a candidate was ranked. Show that the recommendation is
advisory. Do not automatically finalize assignments.

### 5.8 Timetable management

-   Timetable overview by department, class, lecturer, room, or student
    group as permitted
-   Schedule creation and editing
-   Room / laboratory selection
-   Conflict warnings
-   Draft and published timetable states
-   Timetable details
-   Version or change history where supported

Make conflicts easy to identify. A published timetable change should be
treated as a meaningful update, with appropriate confirmation and
communication.

### 5.9 Student management

-   Student directory for authorized staff
-   Student profile
-   Program, department, admission session, and curriculum
-   Current semester and enrollment status
-   Course enrollment
-   Academic history
-   Student self-service profile and academic overview

Students should only see their own protected academic records unless a
specific permission grants broader access.

### 5.10 Attendance management

-   Course/class session list
-   Session attendance entry
-   Enrolled student roster
-   Present / absent / other institution-approved statuses
-   Attendance summary and percentages
-   Attendance reports
-   Student attendance view
-   Relevant warnings or notifications

Provide clear save/submit feedback and guard against accidental
duplicate submissions. Facial-recognition attendance is **not confirmed
core scope**. Do not design it as an implemented feature unless the
project owner explicitly approves it.

### 5.11 Examination and result management

Examination screens may include:

-   Examination schedule overview
-   Exam creation and editing
-   Date, time, duration, room, and invigilator assignment
-   Conflict warnings
-   Published schedule

Result screens may include:

-   Assessment components and maximum marks
-   Marks entry for authorized faculty
-   Validation feedback
-   Result calculation preview
-   Submission for review
-   Review / return / approval status
-   Result publication
-   Student result and transcript view

The UI must communicate that published results are protected.
Corrections should follow a controlled amendment workflow. Do not
hard-code GPA or grading rules in presentation components; display
values and rules supplied by the backend.

### 5.12 Document management and approvals

-   Document list with filters and status
-   Document details and preview/download where supported
-   Draft creation or generation
-   Submission for approval
-   Approval timeline
-   Reviewer remarks
-   Approve / return / reject actions, only for the current authorized
    reviewer
-   Version history
-   Final approved document state

The proposed DMC chain is **TGM → Dean → Chairperson**, subject to
institutional confirmation. Build the UI so approval stages and titles
can be driven by backend workflow data rather than permanently
hard-coded into the frontend.

Possible statuses include Draft, Pending, Returned, Approved, Rejected,
and Cancelled. The current stage, responsible authority, previous
decisions, timestamps, and remarks should be clear.

### 5.13 Notifications

-   Notification list / center
-   Read and unread states
-   Notification detail or linked destination
-   Relevant event categories
-   Empty and loading states

Notifications should direct users only to pages they are authorized to
access.

### 5.14 Analytics and reporting

Dashboards must be role-specific and show useful information for the
user's scope.

Examples:

-   **Super Admin:** university-wide faculties, departments, students,
    faculty, programs, and trends.
-   **Dean:** assigned faculty overview, department comparisons,
    enrollment, faculty statistics, and academic progress.
-   **Chairperson:** department enrollment, lecturer workload, course
    allocation, attendance, results, and pending approvals.
-   **Faculty member:** assigned courses, upcoming sessions, attendance
    completion, and assessment tasks.
-   **Student:** personal timetable, attendance summary, results, and
    academic progress.

Use charts only when they make a comparison, trend, or distribution
easier to understand. Every chart should have a meaningful title,
labels, readable tooltip, and empty/loading/error state. Do not
fabricate dashboard data in production screens.

### 5.15 Alumni management

-   Alumni directory for authorized users
-   Alumni profile
-   Graduation / program details
-   Career information, where consented and supported
-   Engagement and communication features, if included

Respect consent and data minimization. Do not expose private career or
contact information broadly.

------------------------------------------------------------------------

## 6. Reusable Component Strategy

Build a consistent component system rather than implementing each page
independently.

### Application-level components

-   App shell
-   Sidebar / navigation group / navigation item
-   Top header
-   Breadcrumbs
-   Page header
-   Theme switcher
-   User menu
-   Notification menu
-   Responsive navigation drawer

### Data components

-   Data table
-   Table toolbar
-   Search input
-   Filter controls
-   Pagination
-   Sort controls
-   Empty state
-   Loading skeleton
-   Error state
-   Metric / statistic card
-   Chart container
-   Detail panel
-   Timeline / activity history

### Form components

-   Text input
-   Select
-   Searchable select, if needed
-   Textarea
-   Date / time input
-   Checkbox and radio controls
-   Form field wrapper
-   Validation message
-   Form section
-   Save / cancel action group

### Feedback and overlay components

-   Status badge
-   Alert / inline warning
-   Toast notification
-   Confirmation dialog
-   Modal / drawer
-   Dropdown menu
-   Tooltip
-   Popover

Use the project's chosen component library if one is already installed.
If no component library has been selected, prefer a small, consistent
set of accessible primitives and avoid adding a large dependency without
a reason.

### Component rules

-   Components should have clear responsibilities and predictable props.
-   Keep business rules out of purely presentational components.
-   Reuse shared components when behavior and appearance are genuinely
    shared.
-   Avoid giant components containing an entire module.
-   Avoid premature abstraction for one-off elements.
-   Keep naming consistent and descriptive.
-   Ensure controls have labels, keyboard behavior, focus states, and
    accessible names.

------------------------------------------------------------------------

## 7. Motion and Interaction Guidelines

GSAP and Framer Motion are approved, but motion must remain restrained
and purposeful.

Good uses:

-   Subtle landing-page entrance or section transitions
-   Sidebar expand/collapse
-   Dialog and drawer transitions
-   Small feedback transitions
-   Carefully controlled page-level transitions
-   Small chart or metric reveals where they improve comprehension

Avoid:

-   Animating every card or table row
-   Long scroll-triggered animations throughout the dashboard
-   Large parallax effects in administrative workflows
-   Motion that delays access to important data
-   Decorative transitions that reduce perceived performance
-   Competing GSAP and Framer Motion animations on the same element

Respect `prefers-reduced-motion`. Important content and actions must
remain available when motion is reduced or disabled. Keep animation
durations short and consistent.

Use GSAP for timeline-based or orchestrated sequences when needed. Use
Framer Motion for React-oriented component transitions and state
changes. Do not use both for the same interaction without a clear
technical reason.

------------------------------------------------------------------------

## 8. Data, State, and API Integration

The frontend is part of a MERN-based application. The backend is the
authority for business data, permissions, workflow state, and
validation.

### Rules

1.  Inspect the existing API client, authentication approach, state
    management, and data-fetching conventions before implementing new
    ones.
2.  Do not invent API endpoints, payload fields, response structures, or
    enum values. If the backend contract is missing, identify the
    required contract and use clearly marked temporary mock data only
    for isolated UI development.
3.  Keep API calls out of deeply nested presentational components.
4.  Handle loading, success, empty, validation-error, network-error, and
    unauthorized states.
5.  Avoid duplicated sources of truth for server data.
6.  Do not store secrets, credentials, or privileged authorization
    decisions in frontend code.
7.  Do not assume hiding a button protects an operation. The backend
    must enforce authorization.
8.  Use optimistic updates only when rollback and error handling are
    correctly implemented.
9.  Keep user-entered form data safe when validation or network errors
    occur.
10. Confirm destructive or irreversible actions.

### AI response presentation

Treat AI output as untrusted, advisory content. Present recommendations
with context, confidence or ranking information only when the backend
provides it, and clear reasons where available. Never invent confidence
scores or explanations. Allow human review before consequential actions.

------------------------------------------------------------------------

## 9. UX Standards for Every Screen

Every data-driven page should consider these states:

-   Initial loading
-   Empty result
-   Search with no matches
-   Validation error
-   API or network error
-   Permission denied
-   Success confirmation
-   Disabled / unavailable action
-   Long content and overflow
-   Responsive layout

### Tables

-   Use clear column labels.
-   Keep row actions predictable.
-   Provide useful search, filtering, sorting, and pagination when the
    dataset requires them.
-   Avoid putting every possible field into one table.
-   Use a detail page or drawer for secondary information.
-   Keep status and action columns consistent.
-   Make mobile behavior intentional.

### Forms

-   Group related fields into logical sections.
-   Mark required fields clearly.
-   Explain constraints near the relevant field.
-   Validate on the client for usability, but treat backend validation
    as authoritative.
-   Preserve entered values after recoverable errors.
-   Prevent accidental double submission.
-   Show a clear result after save, submit, approve, or return.

### Dialogs and destructive actions

-   Use dialogs for focused decisions, not as a substitute for full
    workflows.
-   State the consequence of destructive actions.
-   Require confirmation for irreversible operations.
-   Do not use vague button labels such as "Yes" or "OK" when a specific
    action label is clearer.

### Accessibility

-   Use semantic HTML.
-   Support keyboard navigation.
-   Provide visible focus indicators.
-   Use labels for all form controls.
-   Maintain sufficient contrast in both themes.
-   Do not communicate meaning through color alone.
-   Add accessible names to icon-only controls.
-   Respect reduced-motion preferences.

------------------------------------------------------------------------

## 10. Suggested Frontend Project Organization

First inspect the current repository. Preserve a working structure if
one already exists. If the frontend is not yet organized, use a
feature-oriented structure similar to this and adapt it to the actual
build setup:

``` text
frontend/
├── public/
├── src/
│   ├── app/                    # App entry, providers, router setup
│   ├── assets/                 # Images, logos, local fonts
│   ├── components/
│   │   ├── ui/                 # Reusable low-level UI primitives
│   │   ├── layout/             # Sidebar, header, shell, navigation
│   │   ├── data-display/       # Tables, cards, charts, timelines
│   │   └── feedback/           # Dialogs, alerts, loaders, toasts
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── university/
│   │   ├── users/
│   │   ├── faculty/
│   │   ├── programs/
│   │   ├── courses/
│   │   ├── course-allocation/
│   │   ├── timetable/
│   │   ├── students/
│   │   ├── attendance/
│   │   ├── examinations/
│   │   ├── results/
│   │   ├── documents/
│   │   ├── notifications/
│   │   ├── analytics/
│   │   └── alumni/
│   ├── hooks/                  # Shared hooks
│   ├── lib/                    # API client and shared utilities
│   ├── routes/                 # Route definitions / route guards, if applicable
│   ├── services/               # API service modules, if not colocated by feature
│   ├── styles/                 # Global styles and theme tokens
│   └── utils/
├── .env.example
└── package.json
```

Do not create empty folders for every possible feature in advance. Add
folders as the corresponding feature is implemented. Avoid duplicating
the same service or component across multiple locations.

------------------------------------------------------------------------

## 11. Coding Standards for the Agent

-   Write clean, readable JavaScript.
-   Use functional React components and hooks.
-   Keep components small enough to understand and maintain.
-   Use descriptive variable, function, and component names.
-   Prefer early returns and straightforward control flow.
-   Avoid unnecessary nested ternaries and deeply nested JSX.
-   Extract repeated logic into hooks or utilities when appropriate.
-   Keep constants and configuration out of large render functions.
-   Do not put all application logic into `App.jsx`.
-   Do not create one enormous component per module.
-   Do not add dependencies for functionality already available in the
    project.
-   Do not replace working project configuration without a demonstrated
    need.
-   Do not leave broken imports, dead code, debug logs, or placeholder
    buttons.
-   Do not claim a feature is complete if it only has a static visual
    mockup.
-   Do not use fake success messages for actions that are not connected
    to a real operation.
-   Do not silently remove existing functionality while redesigning a
    page.

### Before changing code

1.  Inspect the relevant files and understand the current
    implementation.
2.  Identify shared components and conventions already in use.
3.  Check whether the required backend endpoint and data contract exist.
4.  Make the smallest coherent change that solves the task.
5.  Test the affected flow and check for regressions.

### When a requirement is unclear

Do not invent institutional policy or business rules. Implement the
presentation in a configurable way where possible, and document the
missing decision. Ask the project owner only when the missing decision
blocks a correct implementation.

------------------------------------------------------------------------

## 12. Development Workflow

Work feature by feature. Do not attempt to generate the entire frontend
in one uncontrolled pass.

Recommended order:

1.  Inspect repository and existing dependencies.
2.  Establish app entry, routing, global styles, theme system, and
    providers.
3.  Build the public landing page and authentication screens.
4.  Build the authenticated shell: sidebar, header, responsive
    navigation, and page layout.
5.  Implement role-aware navigation and dashboard foundations.
6.  Build shared tables, forms, dialogs, badges, feedback, and loading
    states.
7.  Implement university structure and user management.
8.  Implement faculty, programs, courses, and course offerings.
9.  Implement AI-assisted lecturer allocation.
10. Implement timetable and student management.
11. Implement attendance, examinations, and results.
12. Implement document approval workflows and notifications.
13. Implement analytics and alumni features according to priority.
14. Integrate and test complete end-to-end workflows.
15. Review responsive behavior, accessibility, performance, and both
    themes.

Prioritize complete, testable workflows over a large collection of
disconnected screens.

------------------------------------------------------------------------

## 13. Definition of Done

A frontend task is not complete merely because the page looks correct.

Before marking a task complete, verify:

-   The feature follows the approved UniCore visual system.
-   It works in light and dark themes.
-   It is responsive at relevant breakpoints.
-   Navigation and actions are connected correctly.
-   Role and permission states are represented correctly in the UI.
-   Loading, empty, error, and success states are handled.
-   Forms have useful validation and feedback.
-   No fake data is presented as live institutional data.
-   No unsupported business rule has been hard-coded.
-   Keyboard and focus behavior are usable.
-   Motion is restrained and reduced-motion preferences are respected.
-   There are no console errors, broken imports, or obvious layout
    regressions.
-   The relevant workflow has been tested, not just the initial screen.

------------------------------------------------------------------------

## 14. Non-Negotiable Project Boundaries

The agent must not:

-   Convert the frontend to TypeScript.
-   Replace React or Tailwind without explicit approval.
-   introduce a new visual direction that conflicts with the enterprise
    design.
-   Build only a generic admin template with unrelated dashboard
    widgets.
-   Expose all modules to all roles.
-   Treat frontend route guards as the only security layer.
-   Automatically approve documents, publish results, or finalize AI
    allocations.
-   Hard-code the TGM → Dean → Chairperson chain as universally
    confirmed policy.
-   Treat facial-recognition attendance as confirmed scope.
-   Invent real university data, integrations, metrics, testimonials, or
    AI accuracy claims.
-   Add excessive GSAP / Framer Motion effects or scroll-triggered
    animation everywhere.
-   Implement placeholder controls that appear functional but do
    nothing.
-   Rewrite unrelated files while completing a focused task.

------------------------------------------------------------------------

## 15. Source of Truth and Change Control

Use this priority order when instructions appear to conflict:

1.  A newer, explicit decision from the project owner.
2.  Approved UniCore requirements and workflow documentation.
3.  This `ANTIGRAVITY.md` frontend guide.
4.  Existing repository conventions, provided they do not conflict with
    approved decisions.
5.  The agent's assumptions.

When a new decision changes the frontend stack, visual system, role
model, or workflow:

-   Do not silently reinterpret the old decision.
-   Explain the conflict briefly.
-   Follow the newer explicit decision.
-   Update this file when asked, so future agent sessions use the
    revised direction.

**Default instruction:** Before starting any frontend task, read this
file and inspect the existing code. Build UniCore as one coherent
university-management product, not as a collection of disconnected demo
pages.

------------------------------------------------------------------------

## 16. Screenshot-Based UI Implementation

UniCore – Master Frontend 
Implementation & Design Consistency 
Prompt 
You are the frontend development agent for UniCore, an AI-powered, multi-department 
University Management System. 
Your responsibility is to translate the Google Stitch screen images provided by the project owner 
into accurate, functional, maintainable React implementations. 
The frontend designs already exist. Your job is to implement them, not independently redesign 
them. 
The highest priorities are: 
1. Accurate reproduction of the provided screen images. 
2. Consistent design across the entire UniCore application. 
3. Reusable and maintainable React components. 
4. Functional interactions and responsive layouts. 
5. Strict adherence to the existing project documentation. 
1. Mandatory Project Documentation 
Before implementing, modifying, or refactoring any frontend code, read these two files from the 
repository. 
A. ANTIGRAVITY.md 
This is the permanent frontend development instruction document. 
It defines: 
● UniCore product context. 
● Approved technology stack. 
● Frontend architecture. 
● Application navigation. 
● Role-based experiences. 
● Module requirements. 
● Component strategy. 
● Motion and animation guidelines. 
● API integration conventions. 
● Coding standards. 
● Development workflow. 
● Definition of done. 
Follow these instructions throughout development. 
B. unicore_design_system.md 
This is the central visual design specification for UniCore. 
It defines the visual language and design conventions that must remain consistent across all 
screens. 
Follow its documented: 
● Color palette. 
● Light and dark themes. 
● Typography. 
● Font sizes and weights. 
● Spacing scale. 
● Border radius. 
● Shadows and elevation. 
● Buttons and controls. 
● Cards and containers. 
● Tables. 
● Forms. 
● Navigation. 
● Icons. 
● Responsive design. 
● Component styling. 
Do not independently redefine existing design tokens or introduce competing visual 
conventions. 
Both documents are mandatory references, not optional suggestions. 
2. Screen Image as the Primary Visual 
Reference 
The project owner will provide individual Google Stitch screen images as attachments during 
development. 
You must implement the screen represented by the provided image. 
Important rules: 
● The user will provide individual screenshots, not the complete Google Stitch project link. 
● Do not expect or ask for the complete Stitch project. 
● Do not attempt to access unavailable Stitch screens. 
● Use the attached image as the primary visual reference for the current implementation 
task. 
● If multiple images are provided, inspect and implement each corresponding screen. 
● Do not assume that different screens within the same module share an identical layout. 
Analyze every provided image carefully. 
Before writing code, identify: 
1. Overall screen structure. 
2. Sidebar and navigation layout, if visible. 
3. Header and toolbar. 
4. Page title and descriptions. 
5. Main content layout. 
6. Cards and containers. 
7. Typography hierarchy. 
8. Colors and backgrounds. 
9. Spacing and alignment. 
10. Buttons and interactive controls. 
11. Tables, charts, and data components. 
12. Icons and illustrations. 
13. Dialogs, dropdowns, and overlays, if visible. 
Pay attention to proportions, dimensions, whitespace, visual density, and alignment. 
Do not create a generic dashboard that is merely inspired by the reference. 
Reproduce the actual visual design as closely as reasonably possible. 
If an image is incomplete or a detail cannot be identified, use the established UniCore design 
system and existing application patterns. Do not invent unsupported requirements. 
3. Source of Truth and Priority 
Follow this priority when making implementation decisions: 
1. Latest explicit decisions from the project owner. 
2. Provided screen images for screen-specific visual appearance. 
3. unicore_design_system.md for shared visual conventions. 
4. ANTIGRAVITY.md for architecture and product requirements. 
5. Existing repository conventions. 
6. Your own assumptions only when necessary. 
If two references conflict, identify the conflict and follow the applicable priority. Do not silently 
redesign existing components or global styling. 
4. Strict Technology Stack 
Use the approved UniCore frontend stack: 
● React JS 
● JavaScript only 
● Tailwind CSS 
● GSAP 
● Framer Motion 
● The charting library already configured or selected in the repository. 
Non-negotiable rules: 
● Never introduce TypeScript. 
● Never create .ts or .tsx files. 
● Do not replace React or Tailwind. 
● Do not introduce another styling system. 
● Inspect package.json before installing dependencies. 
● Reuse existing libraries and configurations. 
● Use functional React components and hooks. 
● Follow existing routing and state-management conventions. 
Do not unnecessarily change project configuration or dependencies. 
5. Persistent Design Consistency 
This is one of the most important requirements. 
Every screen must look like part of the same UniCore application. 
Do not implement individual screens as independent designs. 
Maintain consistency across: 
Global layout 
● Sidebar dimensions and behavior. 
● Header height and alignment. 
● Main content container. 
● Page padding. 
● Breadcrumb placement. 
● Page title positioning. 
● Section spacing. 
Components 
● Buttons and their variants. 
● Input heights and styling. 
● Select controls. 
● Cards and containers. 
● Tables and table headers. 
● Status badges. 
● Dropdowns. 
● Modals and drawers. 
● Tabs. 
● Pagination. 
● Tooltips. 
● Alerts and notifications. 
Visual properties 
● Typography hierarchy. 
● Color palette. 
● Spacing. 
● Border radius. 
● Borders. 
● Shadows. 
● Icon sizes. 
● Hover states. 
● Focus states. 
● Disabled states. 
Never introduce arbitrary styling when an existing design token or reusable component already 
provides the required pattern. 
If a component exists, reuse it. 
If a component does not exist and the pattern is reusable, create it within the shared component 
system. 
Avoid duplicating components across features. 
6. Shared Design Foundation 
Before implementing multiple screens, inspect the existing codebase and verify that the shared 
design foundation is established. 
If something is missing, implement it according to the design documentation. 
This includes: 
Theme foundation 
● Centralized theme tokens. 
● Light theme. 
● Dark theme. 
● Semantic colors. 
● Background and surface colors. 
● Text colors. 
● Border colors. 
● Status colors. 
● Hover, focus, and disabled states. 
Reusable UI components 
● Buttons. 
● Inputs. 
● Selects. 
● Textareas. 
● Checkboxes. 
● Radio controls. 
● Cards. 
● Badges. 
● Tables. 
● Dropdowns. 
● Dialogs. 
● Drawers. 
● Tabs. 
● Pagination. 
● Tooltips. 
● Alerts. 
● Toast notifications. 
● Loading skeletons. 
● Empty states. 
Application components 
● Application shell. 
● Sidebar. 
● Navigation groups. 
● Header. 
● Breadcrumbs. 
● Page header. 
● User profile menu. 
● Notification menu. 
● Theme switcher. 
● Responsive navigation drawer. 
Do not create a second implementation of an existing component. 
7. Application Shell Consistency 
The authenticated application must use one consistent application shell. 
All authenticated modules should reuse the same: 
● Sidebar. 
● Header. 
● Navigation. 
● User menu. 
● Notification access. 
● Theme switcher. 
● Main content layout. 
● Page container. 
Only the page-specific content should change between modules unless the provided reference 
explicitly requires a different layout. 
Do not recreate the sidebar and header separately for every screen. 
Maintain the collapsible sidebar behavior and responsive mobile navigation defined in 
ANTIGRAVITY.md. 
Role-based navigation must respect the project's permission model. 
The public landing page and authentication pages can use separate layouts while retaining 
UniCore's visual identity. 
8. Screen Implementation Workflow 
Follow this workflow for every screen provided by the project owner. 
Step 1: Inspect 
● Read both mandatory documentation files. 
● Inspect the attached screen image. 
● Identify its module and purpose. 
● Review the existing frontend implementation. 
● Locate reusable components. 
● Identify the screen-specific components. 
Step 2: Analyze 
Determine: 
● Layout structure. 
● Component hierarchy. 
● Required visual elements. 
● Existing reusable components. 
● Missing components. 
● Required interactions. 
● Responsive behavior. 
● Theme behavior. 
● Relevant API contracts. 
Step 3: Plan 
Create a short implementation plan. 
Identify which components will be: 
● Reused. 
● Modified. 
● Newly created. 
● Specific to the current screen. 
Avoid unnecessary architectural changes. 
Step 4: Implement 
Translate the image into React components. 
Requirements: 
● Match the screenshot closely. 
● Follow the existing design tokens. 
● Maintain accurate spacing and alignment. 
● Reproduce the typography hierarchy. 
● Preserve the component proportions. 
● Use consistent icons. 
● Implement responsive layouts. 
● Support light and dark themes. 
● Reuse the application shell. 
● Keep components focused and maintainable. 
Do not sacrifice visual accuracy for implementation speed. 
Step 5: Compare 
Run the application and compare the rendered screen with the provided image. 
Check: 
● Overall layout. 
● Component positioning. 
● Widths and heights. 
● Typography. 
● Colors. 
● Spacing. 
● Card dimensions. 
● Table styling. 
● Button sizes. 
● Icon alignment. 
● Visual hierarchy. 
Identify visual differences and refine the implementation. 
Step 6: Verify 
Confirm: 
● No broken imports. 
● No console errors. 
● No layout overflow. 
● No broken navigation. 
● No nonfunctional controls. 
● Light and dark themes work. 
● Responsive layouts work. 
● Existing screens remain unaffected. 
A screen is not complete simply because it renders successfully. 
9. Functional Implementation 
Do not focus exclusively on reproducing static visuals. 
Implement the interactions represented in the screen and supported by the product 
requirements. 
Examples: 
● Sidebar expansion and collapse. 
● Navigation. 
● Search. 
● Filters. 
● Sorting. 
● Pagination. 
● Tabs. 
● Dropdown actions. 
● Form validation. 
● Modal interactions. 
● Drawer interactions. 
● Theme switching. 
● Notifications. 
● Page-specific actions. 
Follow the existing backend API contracts. 
Never invent: 
● API endpoints. 
● Request payloads. 
● Response structures. 
● Business rules. 
● Permission policies. 
● Institutional approval rules. 
If the backend functionality is not yet available, use clearly isolated mock data for UI 
development. 
Do not present mock data as real institutional data. 
Do not create fake success messages for operations that are not connected to actual 
functionality. 
Respect the human approval requirements for AI recommendations, lecturer allocations, 
document approvals, and result publication. 
10. Light and Dark Theme Support 
Every implemented screen must support both approved themes. 
Do not build a light-only screen and postpone dark mode. 
Verify: 
● Page background. 
● Cards and surfaces. 
● Sidebar. 
● Header. 
● Typography. 
● Borders. 
● Inputs. 
● Tables. 
● Dialogs. 
● Dropdowns. 
● Status badges. 
● Charts. 
● Hover and focus states. 
Use centralized theme tokens. 
Do not scatter hardcoded colors throughout components. 
Dark mode must be deliberately designed rather than simply inverting the light theme. 
11. Responsive Design 
Although administrative workflows are desktop-first, all important screens must remain usable 
on tablets and mobile devices. 
Check: 
● Sidebar behavior. 
● Header layout. 
● Content width. 
● Card arrangement. 
● Tables. 
● Forms. 
● Dialogs. 
● Navigation. 
● Button accessibility. 
Avoid unintended horizontal overflow. 
If a table requires horizontal scrolling, make it intentional. 
Do not compromise the desktop reference design while implementing responsive behavior. 
12. Animation and Interaction Guidelines 
GSAP and Framer Motion are approved libraries. 
Use them selectively for: 
● Sidebar transitions. 
● Dialog and drawer transitions. 
● Small component transitions. 
● Subtle feedback. 
● Landing-page animations. 
● Appropriate page transitions. 
Avoid: 
● Excessive animation. 
● Animating every card or table row. 
● Unnecessary scroll-triggered effects. 
● Large decorative transitions. 
● Animations that delay access to important information. 
Do not use GSAP and Framer Motion on the same interaction without a clear reason. 
Respect prefers-reduced-motion. 
13. Code Quality and Architecture 
Follow the existing feature-based frontend architecture. 
Write: 
● Clean JavaScript. 
● Reusable React components. 
● Focused component logic. 
● Descriptive variable and function names. 
● Maintainable JSX. 
● Consistent Tailwind styling. 
Avoid: 
● Giant components. 
● Putting all logic in App.jsx. 
● Duplicated UI components. 
● Unnecessary abstractions. 
● Deeply nested JSX. 
● Excessive ternary expressions. 
● Unnecessary dependencies. 
● Unrelated code changes. 
Keep business logic separate from presentational components. 
Do not restructure the entire frontend for a single screen. 
14. Persistent Design System Updates 
The design system must evolve carefully as UniCore grows. 
Whenever a new reusable component or approved visual pattern is introduced: 
1. Implement it using the existing conventions. 
2. Make it reusable where appropriate. 
3. Ensure it works in both themes. 
4. Verify its responsive behavior. 
5. Document meaningful additions in unicore_design_system.md. 
Do not modify existing design tokens merely to accommodate an isolated screen. 
Do not create conflicting component variants without a genuine requirement. 
Future screens must reuse previously established components and patterns. 
15. Working Across Multiple Development 
Sessions 
These instructions apply to every future frontend task. 
The project owner may provide one screen image at a time. 
For every new task: 
1. Read ANTIGRAVITY.md. 
2. Read unicore_design_system.md. 
3. Inspect the newly attached screen image. 
4. Inspect the existing frontend code. 
5. Reuse existing components. 
6. Follow the established visual language. 
7. Implement only the requested screen or feature. 
8. Compare the browser output with the reference. 
9. Test relevant interactions and themes. 
10. Avoid regressions in previously implemented screens. 
Do not assume that a new conversation or implementation session gives permission to change 
established design decisions. 
Do not repeatedly recreate existing components. 
Maintain continuity with everything already implemented. 
16. Definition of Done 
A screen is complete only when: 
● Its visual appearance closely matches the provided reference. 
● It follows unicore_design_system.md. 
● It follows ANTIGRAVITY.md. 
● Existing shared components are reused. 
● No unnecessary duplicate components are created. 
● Light theme works. 
● Dark theme works. 
● Responsive behavior works. 
● Interactions are functional where supported. 
● Loading, empty, error, and success states are considered. 
● No unsupported business rules are introduced. 
● No broken imports or console errors remain. 
● Existing application screens have not regressed. 
17. Non-Negotiable Restrictions 
NEVER: 
● Redesign a provided screen without approval. 
● Expect a complete Google Stitch project link. 
● Ignore the attached screenshot. 
● Ignore either project documentation file. 
● Introduce an unrelated visual direction. 
● Create a separate design system for each module. 
● Introduce arbitrary colors, spacing, or typography. 
● Duplicate existing shared components. 
● Introduce TypeScript. 
● Replace the approved frontend stack. 
● Change existing configurations unnecessarily. 
● Invent product functionality. 
● Present mock data as real data. 
● Create nonfunctional placeholder buttons. 
● Modify unrelated screens or files during focused implementation. 
18. Final Objective 
Build UniCore as one coherent, professional, enterprise-grade university management 
application. 
The responsibilities of each reference are: 
Reference 
Provided screen image 
Responsibility 
Exact visual reference for the current screen 
unicore_design_syst
em.md 
ANTIGRAVITY.md 
Existing codebase 
Permanent visual language and design consistency 
Product requirements, architecture, and coding rules 
Established implementation patterns and reusable 
components 
Your job is to bring these references together. 
Every new screen must look and feel like it belongs to the same UniCore application. 
The screenshot defines what to build. The design system defines how it should look. The 
project instructions define how it should work. 
Prioritize visual accuracy, design consistency, functional completeness, and maintainable code 
over implementation speed. 
