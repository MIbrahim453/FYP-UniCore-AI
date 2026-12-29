import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, GraduationCap, Info } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  CS_PROGRAMS,
  DEPARTMENT_ADVISORS,
  MOCK_DEPARTMENT_STUDENTS,
  STUDENT_SEMESTERS,
  STUDENT_STATUS_OPTIONS,
} from '../data/students.mock';
import { studentSchema } from '../schemas/studentSchema';

function toFormValues(student) {
  if (!student) {
    return {
      name: '',
      rollId: '',
      email: '',
      phone: '',
      program: CS_PROGRAMS[0],
      semester: STUDENT_SEMESTERS[0],
      cohort: 'Fall 2026',
      advisor: DEPARTMENT_ADVISORS[0],
      academicStatus: STUDENT_STATUS_OPTIONS[1],
    };
  }
  return {
    name: student.name,
    rollId: student.rollId,
    email: student.email,
    phone: student.phone ?? '',
    program: student.program,
    semester: student.semester,
    cohort: student.cohort ?? 'Fall 2024',
    advisor: student.advisor ?? DEPARTMENT_ADVISORS[0],
    academicStatus: student.academicStatus ?? STUDENT_STATUS_OPTIONS[1],
  };
}

function StudentForm({ student, onCancel }) {
  const [notice, setNotice] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: toFormValues(student),
    mode: 'onTouched',
  });

  const onSubmit = (values) => {
    const message =
      'Students API is not connected yet. No student enrollment or profile updates were persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${values.name} (${values.rollId})`, { description: message });
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Card 1: Student Identity & Contact */}
      <Card className="p-6">
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Student Identity &amp; Contact
          </legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Full Name"
              placeholder="e.g., Maya Lin"
              className="bg-surface-elevated"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Roll / Registration ID"
              placeholder="e.g., CS-2024-0184"
              className="bg-surface-elevated tabular"
              registration={register('rollId')}
              error={errors.rollId?.message}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Institutional Email"
              type="email"
              placeholder="name@northbridge.edu"
              className="bg-surface-elevated"
              registration={register('email')}
              error={errors.email?.message}
            />
            <FormField
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 284-1940"
              className="bg-surface-elevated tabular"
              registration={register('phone')}
              error={errors.phone?.message}
            />
          </div>
        </fieldset>
      </Card>

      {/* Card 2: Program & Semester Details */}
      <Card className="p-6">
        <fieldset className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <legend className="text-base font-semibold text-ink">Program &amp; Semester Details</legend>
            <Badge tone="primary">DEPT-CS Only</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Authorized Department"
              value="Computer Science (DEPT-CS)"
              readOnly
              disabled
              className="cursor-not-allowed bg-surface-elevated text-ink-muted"
            />
            <FormField
              label="Academic Program"
              as="select"
              registration={register('program')}
              error={errors.program?.message}
            >
              {CS_PROGRAMS.map((program) => (
                <option key={program} value={program} className="bg-surface text-ink">
                  {program}
                </option>
              ))}
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Current Semester"
              as="select"
              registration={register('semester')}
              error={errors.semester?.message}
            >
              {STUDENT_SEMESTERS.map((semester) => (
                <option key={semester} value={semester} className="bg-surface text-ink">
                  {semester}
                </option>
              ))}
            </FormField>
            <FormField
              label="Admission Cohort"
              placeholder="e.g., Fall 2024"
              className="bg-surface-elevated"
              registration={register('cohort')}
              error={errors.cohort?.message}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Faculty Advisor (DEPT-CS)"
              as="select"
              registration={register('advisor')}
              error={errors.advisor?.message}
            >
              {DEPARTMENT_ADVISORS.map((advisor) => (
                <option key={advisor} value={advisor} className="bg-surface text-ink">
                  {advisor}
                </option>
              ))}
            </FormField>
            <FormField
              label="Academic Status"
              as="select"
              registration={register('academicStatus')}
              error={errors.academicStatus?.message}
            >
              {STUDENT_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status} className="bg-surface text-ink">
                  {status}
                </option>
              ))}
            </FormField>
          </div>
        </fieldset>
      </Card>

      {notice && (
        <p
          role="status"
          className="flex gap-2 rounded-btn bg-warning-container px-4 py-3 text-xs leading-5 text-on-warning-container"
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          Save Student
        </Button>
      </div>
    </form>
  );
}

export default function CreateEditStudentPage() {
  const { studentId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(studentId);
  const student = isEditRoute ? MOCK_DEPARTMENT_STUDENTS.find((item) => item.id === studentId) : null;

  if (isEditRoute && !student) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={GraduationCap}
            title="Student record not found"
            description="The requested student record could not be found in this preview dataset."
            action={
              <Link to="/chair/students" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Directory
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[920px] space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Add / Edit Student</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Enroll or update student academic records within Computer Science (DEPT-CS).
          </p>
        </div>

        <Link
          to="/chair/students"
          className={cn(buttonVariants({ variant: 'secondary' }), 'self-start sm:self-auto')}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Directory
        </Link>
      </div>

      <StudentForm
        key={student?.id ?? 'new'}
        student={student}
        onCancel={() => navigate(student ? `/chair/students/${student.id}` : '/chair/students')}
      />
    </div>
  );
}
