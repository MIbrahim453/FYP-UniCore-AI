import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, SearchX, SlidersHorizontal, UserCog } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { MOCK_ROLES, ROLE_STATUS_TONES } from '../data/roles.mock';

// The RBAC / roles API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

export default function RolesPermissionsPage() {
  const [search, setSearch] = useState('');
  const searchId = useId();

  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return MOCK_ROLES;
    return MOCK_ROLES.filter(
      (role) =>
        role.name.toLowerCase().includes(query) ||
        role.description.toLowerCase().includes(query) ||
        role.scope.toLowerCase().includes(query) ||
        role.status.toLowerCase().includes(query),
    );
  }, [search]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Roles &amp; Permissions</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Define institutional roles, governance scopes, and authorization boundaries across UniCore.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/admin/roles/permissions" className={buttonVariants({ variant: 'secondary' })}>
            <BookOpen className="size-4" aria-hidden="true" />
            Permission Catalogue
          </Link>
          <Link to="/admin/roles/assign" className={buttonVariants({ variant: 'primary' })}>
            <UserCog className="size-4" aria-hidden="true" />
            Assign Responsibilities
          </Link>
        </div>
      </div>

      {/* Unified Search + Role Directory Table Card */}
      <Card className="overflow-hidden" aria-label="Role directory">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-[340px]">
            <label htmlFor={searchId} className="sr-only">
              Search roles
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search role name or scope..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <p className="text-xs font-medium text-ink-muted tabular">
            {filteredRoles.length} Institutional {filteredRoles.length === 1 ? 'Role' : 'Roles'}
          </p>
        </div>

        {filteredRoles.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No roles match your search"
            description="Try a different role name, description keyword, or governance scope."
            action={
              <Button variant="secondary" onClick={() => setSearch('')}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Role Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Description
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Assigned Users
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Applicable Scope
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line">
                {filteredRoles.map((role) => (
                  <tr key={role.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4 text-sm font-semibold text-ink">{role.name}</td>
                    <td className="max-w-[320px] px-4 py-4 text-[13px] leading-5 text-ink-muted">
                      {role.description}
                    </td>
                    <td className="px-4 py-4 text-right text-[13px] font-medium text-ink tabular">
                      {numberFormat.format(role.assignedUsers)}
                    </td>
                    <td className="px-4 py-4 text-[13px] text-ink">{role.scope}</td>
                    <td className="px-4 py-4">
                      <Badge tone={ROLE_STATUS_TONES[role.status] ?? 'neutral'}>{role.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/admin/roles/${role.id}/permissions`}
                        className={`${buttonVariants({ variant: 'secondary', size: 'sm' })} text-xs text-primary hover:text-primary`}
                      >
                        <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                        Manage Permissions
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
