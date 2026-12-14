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
