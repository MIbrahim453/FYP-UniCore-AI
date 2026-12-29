import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Info, Layers } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  DEGREE_TYPES,
  MOCK_ACADEMIC_PROGRAMS,
  PROGRAM_COORDINATORS,
  PROGRAM_DURATIONS,
  PROGRAM_STATUSES,
} from '../data/programs.mock';
import { programSchema } from '../schemas/programSchema';

function toFormValues(program) {
  if (!program) {
    return {
      name: '',
      code: '',
      degreeType: DEGREE_TYPES[0],
      duration: PROGRAM_DURATIONS[0],
      status: PROGRAM_STATUSES[0],
      credits: 132,
      coordinator: PROGRAM_COORDINATORS[0],
      overview: '',
    };
  }
  return {
    name: program.name,
    code: program.code,
    degreeType: program.degreeType,
    duration: program.duration,
    status: program.status,
    credits: program.credits,
    coordinator: program.coordinator ?? PROGRAM_COORDINATORS[0],
    overview: program.overview ?? '',
  };
}

function ProgramForm({ program, onCancel }) {
  const [notice, setNotice] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(programSchema),
    defaultValues: toFormValues(program),
    mode: 'onTouched',
  });

  const onSubmit = (values) => {
    const message =
      'Academic programs API is not connected yet. No program specification changes were persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${values.name} (${values.code.toUpperCase()})`, { description: message });
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Card className="p-6 sm:p-8">
        <fieldset className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <legend className="text-base font-semibold text-ink">Program Specification</legend>
            <Badge tone="primary">DEPT-CS Only</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Program Name"
              placeholder="e.g., BS Computer Science"
              className="bg-surface-elevated"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Program Code"
              placeholder="e.g., BS-CS"
              className="bg-surface-elevated tabular"
              registration={register('code')}
              error={errors.code?.message}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Degree Type"
              as="select"
              registration={register('degreeType')}
              error={errors.degreeType?.message}
            >
              {DEGREE_TYPES.map((type) => (
                <option key={type} value={type} className="bg-surface text-ink">
                  {type}
                </option>
              ))}
            </FormField>

            <FormField
              label="Duration"
              as="select"
              registration={register('duration')}
              error={errors.duration?.message}
            >
              {PROGRAM_DURATIONS.map((duration) => (
                <option key={duration} value={duration} className="bg-surface text-ink">
                  {duration}
                </option>
              ))}
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Department"
              value="Computer Science (DEPT-CS)"
              readOnly
              disabled
              className="cursor-not-allowed bg-surface-elevated text-ink-muted"
            />
            <FormField
              label="Program Status"
              as="select"
              registration={register('status')}
              error={errors.status?.message}
            >
              {PROGRAM_STATUSES.map((status) => (
                <option key={status} value={status} className="bg-surface text-ink">
                  {status}
                </option>
              ))}
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Total Credit Hours"
              type="number"
              className="bg-surface-elevated tabular"
              registration={register('credits')}
              error={errors.credits?.message}
            />
            <FormField
              label="Program Coordinator"
              as="select"
              registration={register('coordinator')}
              error={errors.coordinator?.message}
            >
              {PROGRAM_COORDINATORS.map((coordinator) => (
                <option key={coordinator} value={coordinator} className="bg-surface text-ink">
                  {coordinator}
                </option>
              ))}
            </FormField>
          </div>

          <FormField
            label="Program Overview"
            as="textarea"
            rows={3}
            placeholder="Describe curriculum structure, focus areas, and accreditation alignment."
            registration={register('overview')}
            error={errors.overview?.message}
          />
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
          Save Program
        </Button>
      </div>
    </form>
  );
}

export default function CreateEditProgramPage() {
  const { programId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(programId);
  const program = isEditRoute ? MOCK_ACADEMIC_PROGRAMS.find((item) => item.id === programId) : null;

  if (isEditRoute && !program) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Academic program not found"
            description="The requested degree program could not be found in this preview dataset."
            action={
              <Link to="/chair/programs" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Programs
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
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Create / Edit Program</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Configure degree structure and status for Computer Science (DEPT-CS).
          </p>
        </div>

        <Link
          to="/chair/programs"
          className={cn(buttonVariants({ variant: 'secondary' }), 'self-start sm:self-auto')}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Programs
        </Link>
      </div>

      <ProgramForm
        key={program?.id ?? 'new'}
        program={program}
        onCancel={() => navigate(program ? `/chair/programs/${program.id}` : '/chair/programs')}
      />
    </div>
  );
}
