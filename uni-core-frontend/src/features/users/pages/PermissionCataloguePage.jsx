import { useId, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Search, SearchX, SlidersHorizontal } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  MOCK_PERMISSIONS,
  PERMISSION_MODULES,
  PERMISSION_SCOPES,
  PERMISSION_STATUSES,
  PERMISSION_STATUS_TONES,
  TOTAL_SYSTEM_PERMISSIONS,
} from '../data/roles.mock';

// The permissions registry API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

export default function PermissionCataloguePage() {
  const { term } = useOutletContext();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const searchId = useId();

  const filteredPermissions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_PERMISSIONS.filter((perm) => {
      if (moduleFilter !== 'all' && perm.module !== moduleFilter) return false;
      if (scopeFilter !== 'all' && perm.scope !== scopeFilter) return false;
      if (statusFilter !== 'all' && perm.status !== statusFilter) return false;
      if (!query) return true;
      return (
        perm.name.toLowerCase().includes(query) ||
        perm.description.toLowerCase().includes(query) ||
        perm.module.toLowerCase().includes(query) ||
        perm.scope.toLowerCase().includes(query)
      );
    });
  }, [search, moduleFilter, scopeFilter, statusFilter]);

  const clearFilters = () => {
    setSearch('');
    setModuleFilter('all');
    setScopeFilter('all');
    setStatusFilter('all');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Permission Catalogue</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Canonical registry of all granular permissions across university modules and scopes.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Link
          to="/admin/roles/configure"
          className={cn(buttonVariants({ variant: 'primary' }), 'self-start sm:self-auto')}
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Configure Role Matrix
        </Link>
      </div>

      {/* Search & filter toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search permissions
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
            placeholder="Search permission name or description..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:items-center">
          <FilterSelect
            label="Filter by module"
            value={moduleFilter}
            onChange={setModuleFilter}
            options={PERMISSION_MODULES}
            placeholder="All Modules"
            className="sm:min-w-[160px]"
          />
          <FilterSelect
            label="Filter by scope"
            value={scopeFilter}
            onChange={setScopeFilter}
            options={PERMISSION_SCOPES}
            placeholder="All Scopes"
            className="sm:min-w-[120px]"
          />
          <FilterSelect
            label="Filter by status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={PERMISSION_STATUSES}
            placeholder="All Statuses"
            className="sm:min-w-[125px]"
          />
        </div>
      </Card>

      {/* Permissions table */}
      <Card className="overflow-hidden" aria-label="System permissions registry">
        {filteredPermissions.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No permissions match these filters"
            description="Adjust your search query or clear the active module, scope, and status filters to view all permissions."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Permission Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Module
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Description
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Applicable Scope
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line">
                  {filteredPermissions.map((perm) => {
                    const isDeprecated = perm.status === 'Deprecated';
                    return (
                      <tr key={perm.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                        <td
                          className={cn(
                            'px-5 py-4 font-mono text-[13px] font-semibold',
                            isDeprecated ? 'text-ink-muted' : 'text-ink',
                          )}
                        >
                          {perm.name}
                        </td>
                        <td
                          className={cn(
                            'px-4 py-4 text-[13px]',
                            isDeprecated ? 'text-ink-muted' : 'text-ink',
                          )}
                        >
                          {perm.module}
                        </td>
                        <td className="max-w-[340px] px-4 py-4 text-[13px] leading-5 text-ink-muted">
                          {perm.description}
                        </td>
                        <td
                          className={cn(
                            'px-4 py-4 text-[13px]',
                            isDeprecated ? 'text-ink-muted' : 'text-ink',
                          )}
                        >
                          {perm.scope}
                        </td>
                        <td className="px-5 py-4">
                          <Badge tone={PERMISSION_STATUS_TONES[perm.status] ?? 'neutral'}>{perm.status}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-2 border-t border-line px-5 py-3.5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
              <p className="tabular">
                Showing {filteredPermissions.length} of {TOTAL_SYSTEM_PERMISSIONS} system permissions
              </p>
              <p className="tabular">Last synced: {term?.label ?? 'Fall 2026'}</p>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
