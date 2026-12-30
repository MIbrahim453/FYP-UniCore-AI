import { useId, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, ChevronDown, Info, Minus, Save } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  MOCK_ROLE_PERMISSION_PRESETS,
  MOCK_ROLES,
  PERMISSION_ACTIONS,
  PERMISSION_MODULE_GROUPS,
} from '../data/roles.mock';

const DEFAULT_ROLE_ID = 'role-dept-chair';
const numberFormat = new Intl.NumberFormat('en-US');

function clonePreset(roleId) {
  const preset = MOCK_ROLE_PERMISSION_PRESETS[roleId] ?? {};
  const next = {};
  for (const group of PERMISSION_MODULE_GROUPS) {
    for (const cap of group.capabilities) {
      next[cap.id] = new Set(preset[cap.id] ?? []);
    }
  }
  return next;
}

function RoleMatrixEditor({ role, onRoleChange }) {
  const [matrix, setMatrix] = useState(() => clonePreset(role.id));
  const [notice, setNotice] = useState('');
  const selectId = useId();

  const toggleAction = (capabilityId, action) => {
    setMatrix((current) => {
      const updated = new Set(current[capabilityId] ?? []);
      if (updated.has(action)) updated.delete(action);
      else updated.add(action);
      return { ...current, [capabilityId]: updated };
    });
    setNotice('');
  };

  const handleSave = () => {
    const message = `RBAC policy API is not connected yet. Permission updates for ${role.name} were not persisted to the server.`;
    setNotice(message);
    toast.info(`Validated matrix for ${role.name}`, { description: message });
  };

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            Role Permission Configuration
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Configure module capabilities with clear enabled and disabled authorization states.
          </p>
        </div>

        <Button onClick={handleSave} className="self-start sm:self-auto">
          <Save className="size-4" aria-hidden="true" />
          Save Changes
        </Button>
      </div>

      {/* Role Selector & State Legend */}
      <Card as="div" className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={selectId} className="text-xs font-semibold text-ink">
            Select Role:
          </label>

          <div className="relative">
            <select
              id={selectId}
              value={role.id}
              onChange={(event) => onRoleChange(event.target.value)}
              className="h-9 cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-9 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            >
              {MOCK_ROLES.map((item) => (
                <option key={item.id} value={item.id} className="bg-surface text-ink">
                  {item.name} ({item.scope} Scope)
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>

          <Badge tone="primary">
            {numberFormat.format(role.assignedUsers)} Assigned {role.assignedUsers === 1 ? 'User' : 'Users'}
          </Badge>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Enabled
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-muted">
            <span className="size-2 rounded-full bg-ink-muted/40" aria-hidden="true" />
            Disabled
          </span>
        </div>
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

      {/* Module Capability Cards */}
      {PERMISSION_MODULE_GROUPS.map((group) => (
        <Card key={group.id} className="overflow-hidden" aria-labelledby={`module-${group.id}`}>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-6 py-4">
            <div className="min-w-0">
              <h2 id={`module-${group.id}`} className="text-base font-semibold text-ink">
                {group.title}
              </h2>
              <p className="mt-0.5 text-[13px] text-ink-muted">{group.description}</p>
            </div>
            <span className="text-xs font-medium text-ink-muted">{group.scopeLabel}</span>
          </div>

          <ul className="divide-y divide-line">
            {group.capabilities.map((capability) => {
              const enabledSet = matrix[capability.id] ?? new Set();
              return (
                <li
                  key={capability.id}
                  className="flex flex-col gap-4 px-6 py-5 xl:flex-row xl:items-center xl:justify-between"
                >
                  <div className="max-w-md min-w-0">
                    <h3 className="text-sm font-semibold text-ink">{capability.title}</h3>
                    <p className="mt-0.5 text-[13px] leading-5 text-ink-muted">{capability.description}</p>
                  </div>

                  <div
                    role="group"
                    aria-label={`${capability.title} permissions`}
                    className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap md:items-center"
                  >
                    {PERMISSION_ACTIONS.map((action) => {
                      const enabled = enabledSet.has(action);
                      return (
                        <button
                          key={action}
                          type="button"
                          aria-pressed={enabled}
                          onClick={() => toggleAction(capability.id, action)}
                          className={cn(
                            'inline-flex h-8 min-w-[78px] items-center justify-center gap-1.5 rounded-btn border px-3 text-xs font-semibold transition-colors duration-100',
                            enabled
                              ? 'border-success/40 bg-success-container text-on-success-container hover:border-success/70'
                              : 'border-line bg-surface-elevated text-ink-muted hover:border-primary/40 hover:text-ink',
                          )}
                        >
                          {enabled ? (
                            <Check className="size-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Minus className="size-3.5 shrink-0 opacity-70" aria-hidden="true" />
                          )}
                          {action}
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}

export default function RolePermissionConfigPage() {
  const { roleId } = useParams();
  const navigate = useNavigate();

  const resolvedRole = MOCK_ROLES.find((item) => item.id === roleId) ??
    MOCK_ROLES.find((item) => item.id === DEFAULT_ROLE_ID) ??
    MOCK_ROLES[0];

  const handleRoleChange = (nextRoleId) => {
    navigate(`/admin/roles/${nextRoleId}/permissions`);
  };

  return (
    <div className="mx-auto max-w-[1600px]">
      <RoleMatrixEditor key={resolvedRole.id} role={resolvedRole} onRoleChange={handleRoleChange} />
    </div>
  );
}
