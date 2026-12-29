import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Scale, Sparkles } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_COURSE_RECOMMENDATIONS, MOCK_UNASSIGNED_COURSES } from '../data/allocation.mock';

export default function StepAiRecommendations({
  selectedCourseIds,
  activeCourseId,
  onSelectCourseTab,
  chosenLecturers,
  onChooseLecturer,
  onBack,
  onReviewAll,
}) {
  const courseTabs = MOCK_UNASSIGNED_COURSES.filter((c) => selectedCourseIds.has(c.id));
  const currentCourseId = courseTabs.some((c) => c.id === activeCourseId)
    ? activeCourseId
    : courseTabs[0]?.id ?? 'cs-301';

  const recommendationSet = MOCK_COURSE_RECOMMENDATIONS[currentCourseId] ?? MOCK_COURSE_RECOMMENDATIONS['cs-301'];
  const selectedLecturerId = chosenLecturers[currentCourseId] ?? recommendationSet.candidates[0]?.id;

  return (
    <div className="space-y-5">
      {/* Chairperson Authority Banner */}
      <div className="flex items-start gap-3 rounded-xl border border-ai/30 bg-ai-container px-5 py-4 text-on-ai-container">
        <Sparkles className="mt-0.5 size-5 shrink-0 text-ai" aria-hidden="true" />
        <div className="min-w-0 text-xs leading-5">
          <p className="font-semibold">Chairperson Retains Final Authority</p>
          <p className="mt-0.5 opacity-90">
            Candidates are filtered by approved capacity before ranking. Each recommendation includes explicit rationale
            across expertise, availability, shift, and workload.
          </p>
        </div>
      </div>

      {/* Course Selector Pills + Compare Link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Courses with recommendations" className="flex flex-wrap items-center gap-2">
          {courseTabs.map((course) => {
            const isActive = course.id === currentCourseId;
            return (
              <button
                key={course.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCourseTab(course.id)}
                className={cn(
                  'h-9 rounded-btn border px-3.5 text-xs font-semibold transition-colors duration-100',
                  isActive
                    ? 'border-navy bg-navy text-white dark:border-primary dark:bg-primary dark:text-on-primary'
                    : 'border-line bg-surface text-ink hover:bg-surface-elevated',
                )}
              >
                {course.shortLabel}
              </button>
            );
          })}
        </div>

        <Link
          to={`/chair/allocation/compare/${currentCourseId}`}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          <Scale className="size-3.5" aria-hidden="true" />
          Compare Lecturers
        </Link>
      </div>

      {/* Ranked Candidate Cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {recommendationSet.candidates.map((candidate) => {
          const isSelected = candidate.id === selectedLecturerId;
          const isAiRationale = candidate.rationaleTone === 'ai';

          return (
            <Card
              key={candidate.id}
              as="article"
              className={cn(
                'flex flex-col justify-between p-6 transition-colors duration-100',
                isSelected && 'border-ai ring-1 ring-ai/30',
              )}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone={candidate.rankTone}>{candidate.rankBadge}</Badge>
                    <h2 className="mt-2 text-lg font-semibold text-ink">{candidate.name}</h2>
                    <p className="text-xs text-ink-muted">{candidate.roleLine}</p>
                  </div>

                  {isSelected ? (
                    <span className="inline-flex h-8 items-center rounded-btn bg-brand px-3.5 text-xs font-semibold text-white">
                      Selected
                    </span>
                  ) : (
                    <Button
                      size="xs"
                      variant="secondary"
                      onClick={() => onChooseLecturer(currentCourseId, candidate.id)}
                    >
                      Select Instead
                    </Button>
                  )}
                </div>

                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5">
                    <dt className="text-[11px] font-medium text-ink-muted">Expertise</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-ink">{candidate.expertise}</dd>
                  </div>
                  <div className="rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5">
                    <dt className="text-[11px] font-medium text-ink-muted">Shift &amp; Availability</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-ink">{candidate.shiftAvailability}</dd>
                  </div>
                  <div className="rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5">
                    <dt className="text-[11px] font-medium text-ink-muted">Workload After</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-ink tabular">{candidate.workloadAfter}</dd>
                  </div>
                  <div className="rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5">
                    <dt className="text-[11px] font-medium text-ink-muted">Capacity Eligibility</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-ink tabular">{candidate.capacityEligibility}</dd>
                  </div>
                </dl>
              </div>

              <div
                className={cn(
                  'mt-4 rounded-lg border px-4 py-3 text-xs leading-5',
                  isAiRationale
                    ? 'border-ai/25 bg-ai-container text-on-ai-container'
                    : 'border-warning/30 bg-warning-container text-on-warning-container',
                )}
              >
                <p className="font-semibold">{candidate.rationaleTitle}</p>
                <p className="mt-1 opacity-95">{candidate.rationale}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Ineligible or Excluded Candidates */}
      <Card className="overflow-hidden" aria-labelledby="excluded-candidates-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="excluded-candidates-title" className="text-base font-semibold text-ink">
            Ineligible or Excluded Candidates
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Lecturer
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Exclusion Reason
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {recommendationSet.excluded.map((row) => (
                <tr key={row.id}>
                  <td className="px-6 py-3.5 font-semibold text-ink">{row.lecturer}</td>
                  <td className="px-4 py-3.5">
                    <Badge tone={row.statusTone}>{row.status}</Badge>
                  </td>
                  <td className="px-6 py-3.5 text-ink-muted">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={onBack}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Capacity
        </Button>

        <Button onClick={onReviewAll}>
          Review All Allocations
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
