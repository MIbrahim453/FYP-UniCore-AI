import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Building2, Info } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { FACULTY_STATUSES, MOCK_DEAN_OPTIONS, MOCK_FACULTIES } from '../data/faculties.mock';
import { facultySchema } from '../schemas/facultySchema';

const EMPTY_VALUES = {
  name: '',
  code: '',
  description: '',
  dean: '',
  status: 'Active',
  email: '',
  phone: '',
  officeLocation: '',
};

function toFormValues(faculty) {
  if (!faculty) return EMPTY_VALUES;
  return {
    name: faculty.name ?? '',
    code: faculty.code ?? '',
    description: faculty.description ?? '',
    dean: faculty.dean ?? '',
    status: faculty.status ?? 'Active',
    email: faculty.email ?? '',
    phone: faculty.phone ?? '',
    officeLocation: faculty.officeLocation ?? '',
  };
}

function FacultyForm({ faculty, onCancel }) {
  const [notice, setNotice] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(facultySchema),
    defaultValues: toFormValues(faculty),
    mode: 'onTouched',
  });

  const onSubmit = (values) => {
    const label = `${values.name} (${values.code.toUpperCase()})`;
    const message = 'Faculties API is not connected yet. No changes were persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${label}`, { description: message });
  };

  return (
    <Card className="p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Section 1: Faculty Identity */}
        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-ink">Faculty Identity</legend>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <FormField
              label="Faculty name"
              required
              placeholder="e.g., School of Engineering"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Faculty code"
              required
              placeholder="e.g., ENG-01"
              className="tabular"
              registration={register('code')}
              error={errors.code?.message}
            />
          </div>

          <FormField
            label="Description"
            as="textarea"
            rows={3}
            placeholder="Summarize academic programs, schools, and campus scope."
            registration={register('description')}
            error={errors.description?.message}
          />
        </fieldset>

        <hr className="border-line" />

        {/* Section 2: Leadership & Status */}
        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-ink">Leadership &amp; Status</legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Assign Dean"
              as="select"
              registration={register('dean')}
              error={errors.dean?.message}
            >
              <option value="" className="bg-surface text-ink-muted">
                Unassigned
              </option>
              {MOCK_DEAN_OPTIONS.map((option) => (
                <option key={option.value} value={option.value} className="bg-surface text-ink">
                  {option.label}
                </option>
              ))}
            </FormField>

            <FormField
              label="Status"
              as="select"
              registration={register('status')}
              error={errors.status?.message}
            >
              {FACULTY_STATUSES.map((status) => (
                <option key={status} value={status} className="bg-surface text-ink">
                  {status}
                </option>
              ))}
            </FormField>
          </div>
        </fieldset>

        <hr className="border-line" />

        {/* Section 3: Contact Information */}
        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-ink">Contact Information</legend>

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Official email"
              type="email"
              required
              placeholder="dean.faculty@university.edu"
              registration={register('email')}
              error={errors.email?.message}
            />
            <FormField
              label="Office phone"
              type="tel"
              placeholder="+1 (415) 890-4410"
              className="tabular"
              registration={register('phone')}
              error={errors.phone?.message}
            />
            <FormField
              label="Building & Room"
              placeholder="Engineering Hall, Suite 210"
              registration={register('officeLocation')}
              error={errors.officeLocation?.message}
            />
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
            Save Faculty
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function CreateEditFacultyPage() {
  const { facultyId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(facultyId);
  const faculty = isEditRoute ? MOCK_FACULTIES.find((item) => item.id === facultyId) : null;

  if (isEditRoute && !faculty) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={Building2}
            title="Faculty not found"
            description="The requested faculty record could not be found in this preview dataset."
            action={
              <Link to="/admin/faculties" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Faculty Management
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
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Create / Edit Faculty</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Configure faculty identity, leadership assignment, and operational status.
        </p>
      </div>

      <FacultyForm key={faculty?.id ?? 'new'} faculty={faculty} onCancel={() => navigate('/admin/faculties')} />
    </div>
  );
}
