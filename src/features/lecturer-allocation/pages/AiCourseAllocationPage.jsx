import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import AllocationStepper from '../components/AllocationStepper';
import StepAcademicContext from '../components/StepAcademicContext';
import StepAiRecommendations from '../components/StepAiRecommendations';
import StepConfirmAllocation from '../components/StepConfirmAllocation';
import StepLecturerCapacity from '../components/StepLecturerCapacity';
import StepReviewAllocations from '../components/StepReviewAllocations';
import {
  ALLOCATION_PROGRAMS,
  ALLOCATION_SEMESTERS,
  ALLOCATION_SESSIONS,
  MOCK_LECTURER_CAPACITY,
  MOCK_UNASSIGNED_COURSES,
} from '../data/allocation.mock';

const INITIAL_ALLOCATIONS = {
  'cs-301': 'lec-mercer',
  'cs-330': 'lec-chen',
  'cs-322': 'lec-oconnor',
  'cs-314': '',
};

const STEP_META = {
  1: {
    title: 'AI Course Allocation',
    showBadge: true,
    subtitle: 'Step 1 of 5 — Select academic context and courses requiring faculty assignment.',
  },
  2: {
    title: 'Configure Lecturer Capacity',
    showBadge: false,
    subtitle: 'Step 2 of 5 — Validate department lecturer capacity, shifts, and existing commitments before AI ranking.',
  },
  3: {
    title: 'AI Allocation Recommendations',
    showBadge: false,
    subtitle: 'Step 3 of 5 — Review ranked eligible lecturers with transparent explanations before selecting.',
  },
  4: {
    title: 'Review & Adjust Allocations',
    showBadge: false,
    subtitle: 'Step 4 of 5 — Inspect draft assignments, manually reassign lecturers, or remove assignments.',
  },
  5: {
    title: 'Confirm Course Allocation',
    showBadge: false,
    subtitle: 'Step 5 of 5 — Validate capacity & workload rules, review unassigned courses, and publish Fall 2026 allocations.',
  },
};

export default function AiCourseAllocationPage() {
  const [step, setStep] = useState(1);
  const [session, setSession] = useState(ALLOCATION_SESSIONS[0]);
  const [semester, setSemester] = useState(ALLOCATION_SEMESTERS[0]);
  const [program, setProgram] = useState(ALLOCATION_PROGRAMS[0]);

  const [selectedCourseIds, setSelectedCourseIds] = useState(
    () => new Set(MOCK_UNASSIGNED_COURSES.map((course) => course.id)),
  );
  const [proposedCaps, setProposedCaps] = useState(() =>
    Object.fromEntries(MOCK_LECTURER_CAPACITY.map((item) => [item.id, item.approvedMax])),
  );
  const [activeCourseId, setActiveCourseId] = useState(MOCK_UNASSIGNED_COURSES[0].id);
  const [chosenLecturers, setChosenLecturers] = useState(INITIAL_ALLOCATIONS);

  const meta = STEP_META[step] ?? STEP_META[1];

  const handleToggleCourse = (courseId) => {
    setSelectedCourseIds((current) => {
      const next = new Set(current);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });
  };

  const handleCapChange = (lecturerId, value) => {
    setProposedCaps((current) => ({ ...current, [lecturerId]: value }));
  };

  const handleChooseLecturer = (courseId, lecturerId) => {
    setChosenLecturers((current) => ({ ...current, [courseId]: lecturerId }));
  };

  const handleRemoveLecturer = (courseId) => {
    setChosenLecturers((current) => ({ ...current, [courseId]: '' }));
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{meta.title}</h1>
          {meta.showBadge && (
            <Badge tone="ai">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Decision Support
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-sm text-ink-muted">{meta.subtitle}</p>
      </div>

      {/* 5-Step Progress Bar */}
      <AllocationStepper currentStep={step} onStepClick={setStep} />

      {/* Active Step Content */}
      {step === 1 && (
        <StepAcademicContext
          session={session}
          onSessionChange={setSession}
          semester={semester}
          onSemesterChange={setSemester}
          program={program}
          onProgramChange={setProgram}
          selectedCourseIds={selectedCourseIds}
          onToggleCourse={handleToggleCourse}
          onContinue={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <StepLecturerCapacity
          proposedCaps={proposedCaps}
          onCapChange={handleCapChange}
          onBack={() => setStep(1)}
          onGenerate={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <StepAiRecommendations
          selectedCourseIds={selectedCourseIds}
          activeCourseId={activeCourseId}
          onSelectCourseTab={setActiveCourseId}
          chosenLecturers={chosenLecturers}
          onChooseLecturer={handleChooseLecturer}
          onBack={() => setStep(2)}
          onReviewAll={() => setStep(4)}
        />
      )}

      {step === 4 && (
        <StepReviewAllocations
          selectedCourseIds={selectedCourseIds}
          chosenLecturers={chosenLecturers}
          proposedCaps={proposedCaps}
          onChangeLecturer={handleChooseLecturer}
          onRemoveLecturer={handleRemoveLecturer}
          onBack={() => setStep(3)}
          onProceed={() => setStep(5)}
        />
      )}

      {step === 5 && (
        <StepConfirmAllocation
          session={session}
          semester={semester}
          selectedCourseIds={selectedCourseIds}
          chosenLecturers={chosenLecturers}
          proposedCaps={proposedCaps}
          onBack={() => setStep(4)}
        />
      )}
    </div>
  );
}
