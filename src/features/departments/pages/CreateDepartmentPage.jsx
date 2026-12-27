import { useId, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ChevronDown, Info, Layers, Save, Search } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FormField from '../../../components/Forms/FormField';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import {
  DEPARTMENT_LEADERSHIP_ROLES,
  DEPARTMENT_STATUSES,
  MOCK_DEPARTMENTS,
  MOCK_ELIGIBLE_LEADERS,
  MOCK_PARENT_FACULTIES,
} from '../data/departments.mock';
import { departmentSchema } from '../schemas/departmentSchema';

function resolveFacultyId(department) {
  if (department?.facultyId) return department.facultyId;
  const matched = MOCK_PARENT_FACULTIES.find((item) => item.name === department?.faculty);
  return matched?.id ?? MOCK_PARENT_FACULTIES[0].id;
}

function resolveLeaderId(department) {
  if (!department?.chairperson) return '';
  const matched = MOCK_ELIGIBLE_LEADERS.find((item) => item.label.startsWith(department.chairperson));
  return matched?.id ?? '';
}

function toFormValues(department) {
  if (!department) {
    return {
      name: '',
      code: '',
      parentFacultyId: MOCK_PARENT_FACULTIES[0].id,
      status: 'Active',
      description: '',
      email: '',
      phone: '',
      officeLocation: '',
      leadershipRole: DEPARTMENT_LEADERSHIP_ROLES[0],
      leaderUserId: '',
    };
  }
  return {
    name: department.name ?? '',
    code: department.code ?? '',
    parentFacultyId: resolveFacultyId(department),
    status: department.status ?? 'Active',
    description: department.description ?? '',
    email: department.email ?? `${department.code.toLowerCase()}@northbridge.edu`,
    phone: department.phone ?? '+1 (555) 234-8910',
    officeLocation: department.officeLocation ?? '',
    leadershipRole: DEPARTMENT_LEADERSHIP_ROLES[0],
    leaderUserId: resolveLeaderId(department),
  };
}

function DepartmentForm({ department, isEdit, onCancel }) {
  const [facultyQuery, setFacultyQuery] = useState('');
  const [notice, setNotice] = useState('');
  const facultyFilterId = useId();
  const facultySelectId = useId();
  const facultyErrorId = `${facultySelectId}-error`;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(departmentSchema),
    defaultValues: toFormValues(department),
    mode: 'onTouched',
  });

  const filteredFaculties = useMemo(() => {
    const query = facultyQuery.trim().toLowerCase();
    if (!query) return MOCK_PARENT_FACULTIES;
    return MOCK_PARENT_FACULTIES.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.label.toLowerCase().includes(query),
    );
  }, [facultyQuery]);

  const onSubmit = (values) => {
    const label = `${values.name} (${values.code.toUpperCase()})`;
    const message = isEdit
      ? 'Departments API is not connected yet. No department updates were persisted to the server.'
      : 'Departments API is not connected yet. No department record was persisted to the server.';
    setNotice(message);
    toast.info(`Validated: ${label}`, { description: message });
  };

  return (
    <Card className="p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-7">
        {/* Section 1: Department Identity & Hierarchy */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Department Identity &amp; Hierarchy
          </legend>

          <div className={isEdit ? 'grid gap-4 sm:grid-cols-3' : 'grid gap-4 sm:grid-cols-2'}>
            <FormField
              label="Department Name"
              required
              placeholder="e.g., Robotics & Autonomous Systems"
              registration={register('name')}
              error={errors.name?.message}
            />
            <FormField
              label="Department Code"
              required
              placeholder="e.g., DEPT-RAS"
              className="tabular"
              registration={register('code')}
              error={errors.code?.message}
            />
            {isEdit && (
              <FormField label="Status" as="select" registration={register('status')}>
                {DEPARTMENT_STATUSES.map((status) => (
                  <option key={status} value={status} className="bg-surface text-ink">
                    {status}
                  </option>
                ))}
              </FormField>
            )}
          </div>

          {/* Parent Faculty filter + select */}
          <div>
            <label htmlFor={facultySelectId} className="mb-1.5 block text-sm font-medium text-ink">
              Parent Faculty
              <span className="ml-0.5 text-danger" aria-hidden="true">
                *
              </span>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative">
                <label htmlFor={facultyFilterId} className="sr-only">
                  Filter parent faculties
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id={facultyFilterId}
                  type="search"
                  value={facultyQuery}
                  onChange={(event) => setFacultyQuery(event.target.value)}
                  placeholder="Filter parent faculties..."
                  className="block w-full rounded-btn border border-line bg-surface-elevated py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors duration-100 ease-out focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="relative">
                <select
                  id={facultySelectId}
                  aria-required="true"
                  aria-invalid={errors.parentFacultyId ? 'true' : 'false'}
                  aria-describedby={errors.parentFacultyId ? facultyErrorId : undefined}
                  {...register('parentFacultyId')}
                  className={`block w-full cursor-pointer appearance-none rounded-btn border bg-surface py-2.5 pl-3 pr-9 text-sm text-ink transition-colors duration-100 ease-out focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                    errors.parentFacultyId ? 'border-danger focus:border-danger' : 'border-line focus:border-primary'
                  }`}
                >
                  {filteredFaculties.length === 0 ? (
                    <option value="" className="bg-surface text-ink-muted">
                      No matching faculties
                    </option>
                  ) : (
                    filteredFaculties.map((faculty) => (
                      <option key={faculty.id} value={faculty.id} className="bg-surface text-ink">
                        {faculty.label}
                      </option>
                    ))
                  )}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
              </div>
            </div>

            {errors.parentFacultyId && (
              <p id={facultyErrorId} role="alert" className="mt-1.5 text-[13px] text-danger">
                {errors.parentFacultyId.message}
              </p>
            )}
          </div>

          <FormField
            label="Department Description"
            as="textarea"
            rows={3}
            placeholder="Interdisciplinary academic department focused on embedded robotics, autonomous control systems, and mechatronic engineering."
            registration={register('description')}
            error={errors.description?.message}
          />
        </fieldset>

        {/* Section 2: Contact Details */}
        <fieldset className="space-y-4">
          <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
            Contact Details
          </legend>

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Department Email"
              type="email"
              required
              placeholder="robotics@northbridge.edu"
              registration={register('email')}
              error={errors.email?.message}
            />
            <FormField
              label="Office Phone"
              type="tel"
              placeholder="+1 (555) 234-8910"
              className="tabular"
              registration={register('phone')}
              error={errors.phone?.message}
            />
            <FormField
              label="Office Location"
              placeholder="Engineering Annex, Room 304"
              registration={register('officeLocation')}
              error={errors.officeLocation?.message}
            />
          </div>
        </fieldset>

        {/* Section 3: Assign Department Admin or Chairperson */}
        <fieldset className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
            <legend className="text-base font-semibold text-ink">Assign Department Admin or Chairperson</legend>
            <span className="text-xs text-ink-muted">
              {isEdit ? 'Manage full history in Leadership Assignment' : 'Optional at creation'}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Leadership Role"
              as="select"
              registration={register('leadershipRole')}
              error={errors.leadershipRole?.message}
            >
              {DEPARTMENT_LEADERSHIP_ROLES.map((role) => (
                <option key={role} value={role} className="bg-surface text-ink">
                  {role}
                </option>
              ))}
            </FormField>

            <FormField
              label="Select Eligible User"
              as="select"
              registration={register('leaderUserId')}
              error={errors.leaderUserId?.message}
            >
              <option value="" className="bg-surface text-ink-muted">
                Assign later (Unassigned)
              </option>
              {MOCK_ELIGIBLE_LEADERS.map((leader) => (
                <option key={leader.id} value={leader.id} className="bg-surface text-ink">
                  {leader.label}
                </option>
              ))}
            </FormField>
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
            {isEdit ? 'Save Changes' : 'Save Department'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function CreateDepartmentPage() {
  const { departmentId } = useParams();
  const navigate = useNavigate();

  const isEditRoute = Boolean(departmentId);
  const department = isEditRoute ? MOCK_DEPARTMENTS.find((item) => item.id === departmentId) : null;

  if (isEditRoute && !department) {
    return (
      <div className="mx-auto max-w-[920px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Department not found"
            description="The requested department record could not be found in this preview dataset."
            action={
              <Link to="/admin/departments" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Department Management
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
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
          {isEditRoute ? `Edit ${department.name}` : 'Create Department'}
        </h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          {isEditRoute
            ? 'Update department identity, parent faculty link, contact details, and operational status.'
            : 'Register a new academic department, link its parent faculty, and assign initial leadership.'}
        </p>
      </div>

      <DepartmentForm
        key={department?.id ?? 'new'}
        department={department}
        isEdit={isEditRoute}
        onCancel={() => navigate(isEditRoute ? `/admin/departments/${department.id}` : '/admin/departments')}
      />
    </div>
  );
}
