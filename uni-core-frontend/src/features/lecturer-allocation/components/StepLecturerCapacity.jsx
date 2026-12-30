import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { MOCK_LECTURER_CAPACITY } from '../data/allocation.mock';

export default function StepLecturerCapacity({ proposedCaps, onCapChange, onBack, onGenerate }) {
  return (
    <div className="space-y-5">
      {/* Hard Capacity & Eligibility Rule Callout */}
      <div className="flex items-start gap-3 rounded-xl border border-primary/25 bg-primary-container/60 px-5 py-4 text-on-primary-container">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="min-w-0 text-xs leading-5">
          <p className="font-semibold">Hard Capacity &amp; Eligibility Rule</p>
          <p className="mt-0.5 opacity-90">
            Lecturers at or above Chairman-approved maximum capacity, or marked unavailable, are excluded prior to AI
            ranking.
          </p>
        </div>
      </div>

      {/* Lecturer Capacity Table */}
      <Card className="overflow-hidden" aria-label="Lecturer capacity configuration">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Lecturer &amp; Expertise
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Approved Max
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Proposed Cap
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Current Load &amp; Courses
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Remaining
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Availability &amp; Shift
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_LECTURER_CAPACITY.map((lecturer) => {
                const cap = proposedCaps[lecturer.id] ?? lecturer.approvedMax;
                const remaining = Math.max(0, cap - lecturer.currentLoad);
                return (
                  <tr key={lecturer.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink">{lecturer.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{lecturer.expertise}</p>
                    </td>
                    <td className="px-4 py-4 font-medium text-ink tabular">{lecturer.approvedMax} Cr Hrs</td>
                    <td className="px-4 py-4">
                      <input
                        type="number"
                        min={lecturer.currentLoad}
                        max={24}
                        value={cap}
                        onChange={(event) => onCapChange(lecturer.id, Number(event.target.value) || 0)}
                        aria-label={`Proposed credit cap for ${lecturer.name}`}
                        className="h-8 w-16 rounded-btn border border-line bg-surface-elevated px-2.5 text-sm font-medium text-ink tabular focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-ink tabular">
                        {lecturer.currentLoad} Cr Hrs ({lecturer.currentCoursesCount} Courses)
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">{lecturer.currentCoursesList}</p>
                    </td>
                    <td className="px-4 py-4 font-semibold text-ink tabular">{remaining} Cr Hrs</td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{lecturer.days}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{lecturer.shiftStatus}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={onBack}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Context
        </Button>

        <Button onClick={onGenerate} className="bg-ai text-white hover:bg-ai/90">
          <Sparkles className="size-4" aria-hidden="true" />
          Generate AI Recommendations
        </Button>
      </div>
    </div>
  );
}
