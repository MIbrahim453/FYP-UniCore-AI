import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, Search, SearchX, ShieldCheck, UserPlus, UserX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import FormField from '../../../components/Forms/FormField';
import Modal from '../../../components/Modals/Modal';
import Pagination from '../../../components/Tables/Pagination';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import {
  MOCK_USERS,
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
  USER_STATUS_TONES,
} from '../data/users.mock';

// The users directory API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const PAGE_SIZE = 6;

const provisionUserSchema = z.object({
  name: z.string().trim().min(3, 'Enter the user full name.'),
  email: z.string().trim().email('Enter a valid institutional email.'),
  role: z.enum(USER_ROLE_OPTIONS, { message: 'Select an institutional role.' }),
  scope: z.string().trim().min(2, 'Enter the faculty or department scope.'),
});

function getInitials(name = '') {
  const parts = name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function UserManagementPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [viewingUser, setViewingUser] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);
  const [provisionOpen, setProvisionOpen] = useState(false);

  const searchId = useId();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(provisionUserSchema),
    defaultValues: { name: '', email: '', role: USER_ROLE_OPTIONS[4], scope: '' },
    mode: 'onTouched',
  });

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_USERS.filter((user) => {
      if (roleFilter !== 'all' && user.role !== roleFilter) return false;
      if (statusFilter !== 'all' && user.status !== statusFilter) return false;
      if (!query) return true;
      return (
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query) ||
        user.scope.toLowerCase().includes(query)
      );
    });
  }, [search, roleFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleUsers = filteredUsers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const summaryCounts = useMemo(() => {
    const active = MOCK_USERS.filter((u) => u.status === 'Active').length;
    const pending = MOCK_USERS.filter((u) => u.status === 'Pending').length;
    const suspended = MOCK_USERS.filter((u) => u.status === 'Suspended').length;
    return [
      { label: 'Total Accounts', value: MOCK_USERS.length },
      { label: 'Active Users', value: active, tone: 'success' },
      { label: 'Pending Activation', value: pending, tone: 'warning' },
      { label: 'Suspended', value: suspended, tone: 'danger' },
    ];
  }, []);

  const clearFilters = () => {
    setSearch('');
    setRoleFilter('all');
    setStatusFilter('all');
    setPage(1);
  };

  const onProvisionSubmit = (values) => {
    toast.info(`Validated user invitation: ${values.name}`, {
      description: 'User provisioning API is not connected yet. No account or invitation email was created.',
    });
    reset();
    setProvisionOpen(false);
  };

  const confirmStatusToggle = () => {
    if (!statusTarget) return;
    const action = statusTarget.status === 'Suspended' ? 'Reactivate' : 'Suspend';
    toast.info(`${action} requested: ${statusTarget.name}`, {
      description: 'Account status API is not connected yet. No changes were applied.',
    });
    setStatusTarget(null);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">User Management</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Provision institutional accounts, review organizational scopes, and manage account status.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/admin/roles" className={buttonVariants({ variant: 'secondary' })}>
            <ShieldCheck className="size-4" aria-hidden="true" />
            Manage Roles
          </Link>
          <Button onClick={() => setProvisionOpen(true)}>
            <UserPlus className="size-4" aria-hidden="true" />
            Provision User
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <section aria-label="User account summary" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {summaryCounts.map((item) => (
          <Card key={item.label} as="article" className="p-4">
            <p className="text-xs font-medium text-ink-muted">{item.label}</p>
            <p className="mt-1 text-2xl font-semibold text-ink tabular">{item.value}</p>
          </Card>
        ))}
      </section>

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search users
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search name, email, role, or scope..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by role"
            value={roleFilter}
            onChange={(value) => {
              setRoleFilter(value);
              setPage(1);
            }}
            options={USER_ROLE_OPTIONS}
            placeholder="All Roles"
          />
          <FilterSelect
            label="Filter by status"
            value={statusFilter}
            onChange={(value) => {
              setStatusFilter(value);
              setPage(1);
            }}
            options={USER_STATUS_OPTIONS}
            placeholder="All Statuses"
          />
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden" aria-label="Institutional users directory">
        {visibleUsers.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No users match these filters"
            description="Adjust your search term or clear the role and status filters to view all institutional accounts."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      User
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Role
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Organizational Scope
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Last Active
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {visibleUsers.map((user) => (
                    <tr key={user.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white dark:bg-primary dark:text-on-primary">
                            {getInitials(user.name)}
                          </span>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => setViewingUser(user)}
                              className="block truncate text-left text-sm font-medium text-primary hover:underline"
                            >
                              {user.name}
                            </button>
                            <p className="truncate text-xs text-ink-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-ink">{user.role}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{user.scope}</td>
                      <td className="px-4 py-3.5">
                        <Badge tone={USER_STATUS_TONES[user.status] ?? 'neutral'} dot>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-ink-muted tabular">{user.lastActive}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewingUser(user)}
                            aria-label={`View ${user.name}`}
                            title="View account"
                            className="grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink"
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setStatusTarget(user)}
                            aria-label={
                              user.status === 'Suspended' ? `Reactivate ${user.name}` : `Suspend ${user.name}`
                            }
                            title={user.status === 'Suspended' ? 'Reactivate account' : 'Suspend account'}
                            className="grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-danger"
                          >
                            <UserX className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              page={safePage}
              pageSize={PAGE_SIZE}
              totalItems={filteredUsers.length}
              itemLabel="users"
              onPageChange={setPage}
            />
          </>
        )}
      </Card>

      {/* View User Details Modal */}
      <Modal
        open={Boolean(viewingUser)}
        onClose={() => setViewingUser(null)}
        title={viewingUser?.name ?? ''}
        description={viewingUser?.email}
      >
        {viewingUser && (
          <div className="space-y-5">
            <dl className="space-y-2.5 rounded-lg border border-line bg-surface-elevated p-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Assigned Role</dt>
                <dd className="font-semibold text-ink">{viewingUser.role}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Organizational Scope</dt>
                <dd className="font-semibold text-ink">{viewingUser.scope}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Account Status</dt>
                <dd>
                  <Badge tone={USER_STATUS_TONES[viewingUser.status] ?? 'neutral'} dot>
                    {viewingUser.status}
                  </Badge>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Last Active</dt>
                <dd className="font-medium text-ink tabular">{viewingUser.lastActive}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => setViewingUser(null)}>
                Close
              </Button>
              <Link to="/admin/roles/assign" className={buttonVariants({ variant: 'primary' })}>
                Manage Scope &amp; Role
              </Link>
            </div>
          </div>
        )}
      </Modal>

      {/* Suspend / Reactivate Confirmation Modal */}
      <Modal
        open={Boolean(statusTarget)}
        onClose={() => setStatusTarget(null)}
        title={statusTarget?.status === 'Suspended' ? 'Reactivate user account?' : 'Suspend user account?'}
        description={
          statusTarget?.status === 'Suspended'
            ? 'Restores workspace sign-in access for this user under their assigned role.'
            : 'Immediately terminates active sessions and blocks workspace sign-in until reactivated.'
        }
      >
        {statusTarget && (
          <div className="space-y-5">
            <div className="rounded-lg border border-line bg-surface-elevated p-4 text-xs">
              <p className="font-semibold text-ink">{statusTarget.name}</p>
              <p className="mt-0.5 text-ink-muted">
                {statusTarget.role} · {statusTarget.scope}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => setStatusTarget(null)}>
                Cancel
              </Button>
              <Button
                onClick={confirmStatusToggle}
                className={
                  statusTarget.status === 'Suspended' ? undefined : 'bg-danger text-white hover:bg-danger/90'
                }
              >
                {statusTarget.status === 'Suspended' ? 'Reactivate Account' : 'Suspend Account'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Provision User Modal */}
      <Modal
        open={provisionOpen}
        onClose={() => setProvisionOpen(false)}
        title="Provision Institutional User"
        description="Accounts are created by authorized administrators and activated via institutional email."
      >
        <form noValidate onSubmit={handleSubmit(onProvisionSubmit)} className="space-y-4">
          <FormField
            label="Full Name"
            required
            placeholder="e.g., Dr. Hannah Lind"
            registration={register('name')}
            error={errors.name?.message}
          />
          <FormField
            label="Institutional Email"
            type="email"
            required
            placeholder="h.lind@northbridge.edu"
            registration={register('email')}
            error={errors.email?.message}
          />
          <FormField
            label="Role"
            as="select"
            required
            registration={register('role')}
            error={errors.role?.message}
          >
            {USER_ROLE_OPTIONS.map((role) => (
              <option key={role} value={role} className="bg-surface text-ink">
                {role}
              </option>
            ))}
          </FormField>
          <FormField
            label="Organizational Scope"
            required
            placeholder="e.g., Computer Science (DEPT-CS)"
            registration={register('scope')}
            error={errors.scope?.message}
          />

          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
            <Button variant="secondary" onClick={() => setProvisionOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              Send Activation Invite
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
