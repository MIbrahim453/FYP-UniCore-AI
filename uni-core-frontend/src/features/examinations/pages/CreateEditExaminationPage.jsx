import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import ExaminationSubNav from '../components/ExaminationSubNav';

const examSchema = z.object({
  title: z.string().trim().min(3, 'Examination title is required'),
  session: z.string().min(1),
  course: z.string().min(1),
  examType: z.string().min(1),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().min(1, 'Start time is required'),
  duration: z.coerce.number().int().min(15, 'Minimum 15 minutes').max(360, 'Maximum 360 minutes'),
  room: z.string().min(1),
  totalMarks: z.coerce.number().min(1, 'Must be greater than 0'),
  passingMarks: z.coerce.number().min(0),
  weightage: z.coerce.number().min(1).max(100),
  instructions: z.string().trim().optional(),
});

const inputClass =
  'h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

const selectClass =
  'h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-[13px] text-ink transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

export default function CreateEditExaminationPage() {
  const idPrefix = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(examSchema),
    defaultValues: {
      title: 'Final Written Examination — Compiler Construction',
      session: 'Fall 2026 (Active)',
      course: 'CS-301 · Compiler Construction (BS-CS-5A)',
      examType: 'Final Examination',
      date: '2026-12-14',
      startTime: '09:00',
      duration: 180,
      room: 'Lecture Hall A (80 Seats)',
      totalMarks: 100,
      passingMarks: 50,
      weightage: 50,
      instructions:
        'Closed-book examination. Students must carry their UniCore Student ID card and arrive 15 minutes prior to start time. Non-programmable calculators are permitted; mobile phones and smartwatches must be switched off and stored.',
    },
  });

  const onSubmit = (values) => {
    toast.info(`Validated "${values.title}"`, {
      description: 'Backend examination persistence API is not connected yet — no record was saved.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Create / Edit Examination</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Configure examination metadata, date and time slot, marks distribution, and candidate instructions.
        </p>
      </div>

      {/* Sub-navigation */}
      <ExaminationSubNav active="create" />

      {/* Form Card */}
      <Card className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          {/* Section 1: Examination Information */}
          <section aria-labelledby={`${idPrefix}-info-heading`} className="space-y-4">
            <h2 id={`${idPrefix}-info-heading`} className="border-b border-line pb-3 text-[15px] font-semibold text-ink">
              Examination Information
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor={`${idPrefix}-title`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Examination Title
                </label>
                <input id={`${idPrefix}-title`} type="text" {...register('title')} className={inputClass} />
                {errors.title && <p className="mt-1 text-xs text-danger">{errors.title.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-session`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Academic Session
                </label>
                <div className="relative">
                  <select id={`${idPrefix}-session`} {...register('session')} className={selectClass}>
                    <option value="Fall 2026 (Active)">Fall 2026 (Active)</option>
                    <option value="Spring 2026">Spring 2026</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                </div>
              </div>

              <div>
                <label htmlFor={`${idPrefix}-course`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Course
                </label>
                <div className="relative">
                  <select id={`${idPrefix}-course`} {...register('course')} className={selectClass}>
                    <option value="CS-301 · Compiler Construction (BS-CS-5A)">
                      CS-301 · Compiler Construction (BS-CS-5A)
                    </option>
                    <option value="CS-204 · Data Structures (BS-CS-3A)">CS-204 · Data Structures (BS-CS-3A)</option>
                    <option value="CS-415 · Distributed Systems (BS-CS-7A)">
                      CS-415 · Distributed Systems (BS-CS-7A)
                    </option>
                    <option value="CS-322 · Human-AI Interaction (BS-CS-5A)">
                      CS-322 · Human-AI Interaction (BS-CS-5A)
                    </option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                </div>
              </div>

              <div>
                <label htmlFor={`${idPrefix}-type`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Examination Type
                </label>
                <div className="relative">
                  <select id={`${idPrefix}-type`} {...register('examType')} className={selectClass}>
                    <option value="Final Examination">Final Examination</option>
                    <option value="Midterm Examination">Midterm Examination</option>
                    <option value="Lab Evaluation">Lab Evaluation</option>
                    <option value="Quiz Assessment">Quiz Assessment</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Date, Time & Venue */}
          <section aria-labelledby={`${idPrefix}-schedule-heading`} className="space-y-4">
            <h2
              id={`${idPrefix}-schedule-heading`}
              className="border-b border-line pb-3 text-[15px] font-semibold text-ink"
            >
              Date, Time &amp; Venue
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor={`${idPrefix}-date`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Date
                </label>
                <input id={`${idPrefix}-date`} type="date" {...register('date')} className={`${inputClass} tabular`} />
                {errors.date && <p className="mt-1 text-xs text-danger">{errors.date.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-time`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Start Time
                </label>
                <input
                  id={`${idPrefix}-time`}
                  type="time"
                  {...register('startTime')}
                  className={`${inputClass} tabular`}
                />
                {errors.startTime && <p className="mt-1 text-xs text-danger">{errors.startTime.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-duration`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Duration (Minutes)
                </label>
                <input
                  id={`${idPrefix}-duration`}
                  type="number"
                  {...register('duration')}
                  className={`${inputClass} tabular`}
                />
                {errors.duration && <p className="mt-1 text-xs text-danger">{errors.duration.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-room`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Room / Hall
                </label>
                <div className="relative">
                  <select id={`${idPrefix}-room`} {...register('room')} className={selectClass}>
                    <option value="Lecture Hall A (80 Seats)">Lecture Hall A (80 Seats)</option>
                    <option value="Lecture Hall B (70 Seats)">Lecture Hall B (70 Seats)</option>
                    <option value="Room 304 (50 Seats)">Room 304 (50 Seats)</option>
                    <option value="Room 308 (45 Seats)">Room 308 (45 Seats)</option>
                    <option value="CS-Lab 2 (40 Workstations)">CS-Lab 2 (40 Workstations)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Marks Configuration */}
          <section aria-labelledby={`${idPrefix}-marks-heading`} className="space-y-4">
            <h2
              id={`${idPrefix}-marks-heading`}
              className="border-b border-line pb-3 text-[15px] font-semibold text-ink"
            >
              Marks Configuration
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label htmlFor={`${idPrefix}-total`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Total Marks
                </label>
                <input
                  id={`${idPrefix}-total`}
                  type="number"
                  {...register('totalMarks')}
                  className={`${inputClass} tabular`}
                />
                {errors.totalMarks && <p className="mt-1 text-xs text-danger">{errors.totalMarks.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-passing`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Passing Marks
                </label>
                <input
                  id={`${idPrefix}-passing`}
                  type="number"
                  {...register('passingMarks')}
                  className={`${inputClass} tabular`}
                />
                {errors.passingMarks && <p className="mt-1 text-xs text-danger">{errors.passingMarks.message}</p>}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-weightage`} className="mb-1.5 block text-xs font-semibold text-ink">
                  Course Weightage (%)
                </label>
                <input
                  id={`${idPrefix}-weightage`}
                  type="number"
                  {...register('weightage')}
                  className={`${inputClass} tabular`}
                />
                {errors.weightage && <p className="mt-1 text-xs text-danger">{errors.weightage.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-instructions`} className="mb-1.5 block text-xs font-semibold text-ink">
                Candidate &amp; Invigilator Instructions
              </label>
              <textarea
                id={`${idPrefix}-instructions`}
                rows={4}
                {...register('instructions')}
                className="w-full rounded-btn border border-line bg-surface-elevated p-3 text-[13px] leading-relaxed text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>
          </section>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-5">
            <Link
              to="/chair/examinations/schedule"
              className="inline-flex h-9 items-center justify-center rounded-btn border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
            >
              Cancel
            </Link>
            <Button type="submit">Save Examination</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
