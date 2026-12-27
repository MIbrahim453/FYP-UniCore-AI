import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Check, Info, Save, Users } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  FACULTY_ASSIGNMENT_STATUSES,
  FACULTY_RANKS,
  FACULTY_SHIFT_OPTIONS,
  MOCK_DEPARTMENT_FACULTY,
  TEACHING_DAYS,
} from '../data/departmentFaculty.mock';
import { facultyMemberSchema } from '../schemas/facultyMemberSchema';

function toFormValues(member) {
  if (!member) {
    return {
      name: '',
      email: '',
      rank: FACULTY_RANKS[0],
      specialization: '',
      maxCreditHours: 15,
      maxCourses: 4,
      assignmentStatus: FACULTY_ASSIGNMENT_STATUSES[0],
      preferredShift: FACULTY_SHIFT_OPTIONS[0],
    };
  }
  return {
    name: member.name,
    email: member.email,
    rank: member.rank,
    specialization: member.fullSpecialization ?? member.specialization,
    maxCreditHours: member.maxLoad ?? 15,
    maxCourses: member.maxCourses ?? 4,
    assignmentStatus: member.assignmentStatus ?? 'Active',
    preferredShift: member.shiftOption ?? FACULTY_SHIFT_OPTIONS[0],
  };
}

function FacultyMemberForm({ member, onCancel }) {
  const [selectedDays, setSelectedDays] = useState(
    () => new Set(member?.availableDays ?? ['Mon', 'Tue', 'Wed', 'Thu']),
  );
  const [daysError, setDaysError] = useState('');
  const [notice, setNotice] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(facultyMemberSchema),
    defaultValues: toFormValues(member),
    mode: 'onTouched',
  });

  const toggleDay = (day) => {
    setSelectedDays((current) => {
      const next = new Set(current);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
    if (daysError) setDaysError('');
    setNotice('');
  };

  const onSubmit = (values) => {
    if (selectedDays.size === 0) {
      setDaysError('Select at least one available teaching day.');
      return;
    }
    setDaysError('');
    const message =
      'Faculty member API is not connected yet. No profile or capacity changes were persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${values.name}`, { description: message });
  };

  return (
    <Card className="p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-7">
        {/* Section 1: Academic Profile */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Academic Profile
          </legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Full Name"
              placeholder="e.g., Dr. Alan Mercer"
              className="bg-surface-elevated"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Institutional Email"
              type="email"
              placeholder="name@northbridge.edu"
              className="bg-surface-elevated"
              registration={register('email')}
              error={errors.email?.message}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Academic Rank"
              as="select"
              registration={register('rank')}
              error={errors.rank?.message}
            >
              {FACULTY_RANKS.map((rank) => (
                <option key={rank} value={rank} className="bg-surface text-ink">
                  {rank}
                </option>
              ))}
            </FormField>

            <FormField
              label="Specialization"
              placeholder="e.g., Compiler Design & Operating Systems"
              className="bg-surface-elevated"
              registration={register('specialization')}
              error={errors.specialization?.message}
            />
          </div>
        </fieldset>

        {/* Section 2: Teaching Capacity Management */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Teaching Capacity Management
          </legend>

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Max Credit Hours / Term"
              type="number"
              className="bg-surface-elevated tabular"
              registration={register('maxCreditHours')}
              error={errors.maxCreditHours?.message}
            />
            <FormField
              label="Max Concurrent Courses"
              type="number"
              className="bg-surface-elevated tabular"
              registration={register('maxCourses')}
              error={errors.maxCourses?.message}
            />
            <FormField
              label="Assignment Status"
              as="select"
              registration={register('assignmentStatus')}
              error={errors.assignmentStatus?.message}
            >
              {FACULTY_ASSIGNMENT_STATUSES.map((status) => (
                <option key={status} value={status} className="bg-surface text-ink">
                  {status}
                </option>
              ))}
            </FormField>
          </div>
        </fieldset>

        {/* Section 3: Availability & Shift Preferences */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Availability &amp; Shift Preferences
          </legend>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <FormField
              label="Preferred Teaching Shift"
              as="select"
              registration={register('preferredShift')}
              error={errors.preferredShift?.message}
            >
              {FACULTY_SHIFT_OPTIONS.map((shift) => (
                <option key={shift} value={shift} className="bg-surface text-ink">
                  {shift}
                </option>
              ))}
            </FormField>

            <div>
              <p className="mb-1.5 block text-sm font-medium text-ink">Available Teaching Days</p>
              <div role="group" aria-label="Available teaching days" className="flex flex-wrap items-center gap-2 pt-0.5">
                {TEACHING_DAYS.map((day) => {
                  const active = selectedDays.has(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleDay(day)}
                      className={cn(
                        'inline-flex h-9 items-center gap-2 rounded-btn border px-3 text-xs font-semibold transition-colors duration-100',
                        active
                          ? 'border-primary/40 bg-primary-container/40 text-ink'
                          : 'border-line bg-surface text-ink-muted hover:bg-surface-elevated hover:text-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-4 place-items-center rounded-full border transition-colors duration-100',
                          active ? 'border-brand bg-brand text-white' : 'border-line bg-surface',
                        )}
                        aria-hidden="true"
                      >
                        {active && <Check className="size-2.5 stroke-[3]" />}
                      </span>
                      {day}
                    </button>
                  );
                })}
              </div>
              {daysError && (
                <p role="alert" className="mt-1.5 text-[13px] text-danger">
                  {daysError}
                </p>
              )}
            </div>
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
            Save Faculty
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function CreateEditFacultyMemberPage() {
  const { memberId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(memberId);
  const member = isEditRoute ? MOCK_DEPARTMENT_FACULTY.find((item) => item.id === memberId) : null;

  if (isEditRoute && !member) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={Users}
            title="Faculty member not found"
            description="The requested faculty member could not be found in this preview dataset."
            action={
              <Link to="/chair/faculty" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Faculty Directory
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[920px] space-y-6">
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Add / Edit Faculty Member</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Configure profile, teaching capacity, and shift preferences for Computer Science (DEPT-CS).
        </p>
      </div>

      <FacultyMemberForm key={member?.id ?? 'new'} member={member} onCancel={() => navigate('/chair/faculty')} />
    </div>
  );
}
