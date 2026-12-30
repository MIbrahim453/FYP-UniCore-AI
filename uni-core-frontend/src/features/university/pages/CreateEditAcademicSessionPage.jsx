import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CalendarDays, Info, Save } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import {
  DEFAULT_SEMESTERS,
  MOCK_ACADEMIC_SESSIONS,
  SESSION_FORM_STATUS_OPTIONS,
} from '../data/academicSessions.mock';
import { academicSessionSchema } from '../schemas/academicSessionSchema';

function toFormValues(session) {
  if (!session) {
    return {
      name: '',
      status: SESSION_FORM_STATUS_OPTIONS[0],
      startDate: '',
      endDate: '',
      setCurrent: false,
      semesters: DEFAULT_SEMESTERS.map((item) => ({ ...item })),
    };
  }
  return {
    name: session.name,
    status: session.statusOption ?? SESSION_FORM_STATUS_OPTIONS[0],
    startDate: session.startDateIso ?? '',
    endDate: session.endDateIso ?? '',
    setCurrent: Boolean(session.isCurrent),
    semesters: (session.semesters ?? DEFAULT_SEMESTERS).map((item) => ({ ...item })),
  };
}

function getWeeksLabel(startDate, endDate, fallbackWeeks) {
  if (startDate && endDate && endDate > startDate) {
    const ms = new Date(endDate).getTime() - new Date(startDate).getTime();
    const weeks = Math.max(1, Math.round(ms / (7 * 24 * 60 * 60 * 1000)));
    return `${weeks} ${weeks === 1 ? 'Week' : 'Weeks'}`;
  }
  return `${fallbackWeeks} Weeks`;
}

function AcademicSessionForm({ session, onCancel }) {
  const [notice, setNotice] = useState('');

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(academicSessionSchema),
    defaultValues: toFormValues(session),
    mode: 'onTouched',
  });

  const watchedSemesters = useWatch({ control, name: 'semesters' }) ?? DEFAULT_SEMESTERS;

  const onSubmit = (values) => {
    const message =
      'Academic sessions API is not connected yet. No session or semester schedule was persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${values.name}`, { description: message });
  };

  return (
    <Card className="p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-7">
        {/* Section 1: Session Details */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Session Details
          </legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Session Name"
              placeholder="e.g., Academic Year 2027–2028"
              className="bg-surface-elevated"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Status"
              as="select"
              registration={register('status')}
              error={errors.status?.message}
            >
              {SESSION_FORM_STATUS_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-surface text-ink">
                  {option}
                </option>
              ))}
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Start Date"
              type="date"
              className="bg-surface-elevated tabular"
              registration={register('startDate')}
              error={errors.startDate?.message}
            />
            <FormField
              label="End Date"
              type="date"
              className="bg-surface-elevated tabular"
              registration={register('endDate')}
              error={errors.endDate?.message}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-ink">
            <input
              type="checkbox"
              {...register('setCurrent')}
              className="size-4 rounded-full border-line accent-brand"
            />
            <span>Set as Current Academic Session immediately upon saving</span>
          </label>
        </fieldset>

        {/* Section 2: Semester Configuration */}
        <fieldset className="space-y-3">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Semester Configuration
          </legend>

          <div className="space-y-3 pt-1">
            {watchedSemesters.map((semester, index) => {
              const semErrors = errors.semesters?.[index];
              const weeksText = getWeeksLabel(semester.startDate, semester.endDate, semester.weeks);

              return (
                <div
                  key={semester.id}
                  className="rounded-lg border border-line bg-surface-elevated p-4"
                >
                  <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,185px)_minmax(0,185px)]">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{semester.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">
                        {weeksText} · {semester.note}
                      </p>
                    </div>

                    <div>
                      <input
                        type="date"
                        aria-label={`${semester.name} start date`}
                        {...register(`semesters.${index}.startDate`)}
                        className={`block w-full rounded-btn border bg-surface px-3 py-2 text-sm text-ink tabular transition-colors duration-100 focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                          semErrors?.startDate ? 'border-danger focus:border-danger' : 'border-line focus:border-primary'
                        }`}
                      />
                    </div>

                    <div>
                      <input
                        type="date"
                        aria-label={`${semester.name} end date`}
                        {...register(`semesters.${index}.endDate`)}
                        className={`block w-full rounded-btn border bg-surface px-3 py-2 text-sm text-ink tabular transition-colors duration-100 focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                          semErrors?.endDate ? 'border-danger focus:border-danger' : 'border-line focus:border-primary'
                        }`}
                      />
                    </div>
                  </div>

                  {(semErrors?.startDate?.message || semErrors?.endDate?.message) && (
                    <p role="alert" className="mt-2 text-xs text-danger">
                      {semErrors.startDate?.message ?? semErrors.endDate?.message}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>

        {notice && (
          <p
            role="status"
            className="flex gap-2 rounded-btn bg-warning-container px-3.5 py-2.5 text-xs leading-5 text-on-warning-container"
          >
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {notice}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="size-4" aria-hidden="true" />
            Save Session
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function CreateEditAcademicSessionPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(sessionId);
  const session = isEditRoute ? MOCK_ACADEMIC_SESSIONS.find((item) => item.id === sessionId) : null;

  if (isEditRoute && !session) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={CalendarDays}
            title="Academic session not found"
            description="The requested academic session could not be found in this preview dataset."
            action={
              <Link to="/admin/academic-sessions" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Academic Sessions
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[920px] space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
          Create / Edit Academic Session
        </h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Define academic year boundaries, semester schedules, and activation status.
        </p>
      </div>

      <AcademicSessionForm
        key={session?.id ?? 'new'}
        session={session}
        onCancel={() => navigate('/admin/academic-sessions')}
      />
    </div>
  );
}
