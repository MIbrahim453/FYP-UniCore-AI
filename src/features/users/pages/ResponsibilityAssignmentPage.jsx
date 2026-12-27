import { useId, useState } from 'react';
import { Info, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import FormField from '../../../components/Forms/FormField';
import Modal from '../../../components/Modals/Modal';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import {
  MOCK_ASSIGNMENT_HISTORY,
  MOCK_EXISTING_ASSIGNMENTS,
  MOCK_ROLES,
  MOCK_TARGET_USERS,
  SCOPE_LEVEL_OPTIONS,
  SCOPE_TARGETS_BY_LEVEL,
} from '../data/roles.mock';

// The responsibility assignment API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

const HISTORY_DOT_TONES = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
};

export default function ResponsibilityAssignmentPage() {
  const [targetUser, setTargetUser] = useState(MOCK_TARGET_USERS[0]);
  const [role, setRole] = useState('Department Chairperson');
  const [scopeLevel, setScopeLevel] = useState(SCOPE_LEVEL_OPTIONS[0]);
  const [scopeTarget, setScopeTarget] = useState(SCOPE_TARGETS_BY_LEVEL[SCOPE_LEVEL_OPTIONS[0]][0]);
  const [userError, setUserError] = useState('');
  const [notice, setNotice] = useState('');
  const [revokingGrant, setRevokingGrant] = useState(null);

  const usersListId = useId();
  const availableTargets = SCOPE_TARGETS_BY_LEVEL[scopeLevel] ?? [];

  const handleScopeLevelChange = (nextLevel) => {
    setScopeLevel(nextLevel);
    const nextTargets = SCOPE_TARGETS_BY_LEVEL[nextLevel] ?? [];
    setScopeTarget(nextTargets[0] ?? '');
    setNotice('');
  };

  const handleAssignSubmit = (event) => {
    event.preventDefault();
    const trimmedUser = targetUser.trim();
    if (!trimmedUser) {
      setUserError('Select or enter a target user.');
      return;
    }
    setUserError('');
    const message =
      'Responsibility assignment API is not connected yet. No role grant was persisted to the server.';
    setNotice(message);
    toast.info(`Validated grant: ${role}`, {
      description: `${trimmedUser} → ${scopeTarget}. ${message}`,
    });
  };

  const confirmRevoke = () => {
    if (!revokingGrant) return;
    toast.info(`Revoke requested: ${revokingGrant.user}`, {
      description: 'RBAC revocation API is not connected yet. No access was revoked.',
    });
    setRevokingGrant(null);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Responsibility Assignment</h1>
        <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          Assign institutional roles to users and bind them to specific faculty or department scopes.
          {IS_SAMPLE_DATA && (
            <Badge tone="neutral" className="font-medium">
              Sample data
            </Badge>
          )}
        </p>
      </div>

      {/* Card 1: Assign Role & Organizational Scope */}
      <Card className="p-6" aria-labelledby="assign-scope-title">
        <h2 id="assign-scope-title" className="border-b border-line pb-3 text-base font-semibold text-ink">
          Assign Role &amp; Organizational Scope
        </h2>

        <form noValidate onSubmit={handleAssignSubmit} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <FormField
                label="Target User"
                list={usersListId}
                value={targetUser}
                onChange={(event) => {
                  setTargetUser(event.target.value);
                  if (userError) setUserError('');
                  setNotice('');
                }}
                placeholder="Search user name or email..."
                error={userError}
                className="bg-surface-elevated"
              />
              <datalist id={usersListId}>
                {MOCK_TARGET_USERS.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </div>

            <FormField
              label="Role"
              as="select"
              value={role}
              onChange={(event) => {
                setRole(event.target.value);
                setNotice('');
              }}
            >
              {MOCK_ROLES.map((item) => (
                <option key={item.id} value={item.name} className="bg-surface text-ink">
                  {item.name}
                </option>
              ))}
            </FormField>

            <FormField
              label="Scope Level"
              as="select"
              value={scopeLevel}
              onChange={(event) => handleScopeLevelChange(event.target.value)}
            >
              {SCOPE_LEVEL_OPTIONS.map((level) => (
                <option key={level} value={level} className="bg-surface text-ink">
                  {level}
                </option>
              ))}
            </FormField>

            <FormField
              label="Faculty / Department"
              as="select"
              value={scopeTarget}
              onChange={(event) => {
                setScopeTarget(event.target.value);
                setNotice('');
              }}
            >
              {availableTargets.map((target) => (
                <option key={target} value={target} className="bg-surface text-ink">
                  {target}
                </option>
              ))}
            </FormField>
          </div>

          {notice && (
            <p
              role="status"
              className="mt-4 flex gap-2 rounded-btn bg-warning-container px-3.5 py-2.5 text-xs leading-5 text-on-warning-container"
            >
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {notice}
            </p>
          )}

          <div className="mt-5 flex justify-end">
            <Button type="submit">
              <UserCheck className="size-4" aria-hidden="true" />
              Assign Responsibility
            </Button>
          </div>
        </form>
      </Card>

      {/* Card 2: Existing Assignments */}
      <Card className="overflow-hidden" aria-labelledby="existing-assignments-title">
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="existing-assignments-title" className="text-base font-semibold text-ink">
            Existing Assignments
          </h2>
          <span className="text-xs font-medium text-ink-muted">Active Grants</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  User
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Assigned Role
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Organizational Scope
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Effective Since
                </th>
                <th scope="col" className="px-6 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_EXISTING_ASSIGNMENTS.map((grant) => (
                <tr key={grant.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-3.5 font-semibold text-ink">{grant.user}</td>
                  <td className="px-4 py-3.5 text-ink">{grant.role}</td>
                  <td className="px-4 py-3.5 text-ink-muted">{grant.scope}</td>
                  <td className="px-4 py-3.5 text-ink-muted tabular">{grant.effectiveSince}</td>
                  <td className="px-6 py-3.5 text-right">
                    <Button
                      size="xs"
                      variant="secondary"
                      onClick={() => setRevokingGrant(grant)}
                      aria-label={`Revoke ${grant.role} for ${grant.user}`}
                    >
                      Revoke
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Card 3: Assignment History */}
      <Card className="p-6" aria-labelledby="responsibility-history-title">
        <h2 id="responsibility-history-title" className="text-base font-semibold text-ink">
          Assignment History
        </h2>

        <ol className="mt-3 divide-y divide-line">
          {MOCK_ASSIGNMENT_HISTORY.map((entry) => (
            <li key={entry.id} className="flex items-start gap-3 py-3 last:pb-0">
              <span
                className={cn(
                  'mt-1.5 size-2 shrink-0 rounded-full',
                  HISTORY_DOT_TONES[entry.tone] ?? HISTORY_DOT_TONES.primary,
                )}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[13px] leading-5 text-ink">{entry.text}</p>
                <p className="mt-0.5 text-xs text-ink-muted tabular">{entry.meta}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      {/* Revoke confirmation dialog */}
      <Modal
        open={Boolean(revokingGrant)}
        onClose={() => setRevokingGrant(null)}
        title="Revoke organizational responsibility?"
        description="This immediately removes role permissions for the selected scope once connected to the backend."
      >
        {revokingGrant && (
          <div className="space-y-5">
            <dl className="space-y-2 rounded-lg border border-line bg-surface-elevated p-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">User</dt>
                <dd className="font-semibold text-ink">{revokingGrant.user}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Assigned Role</dt>
                <dd className="font-semibold text-ink">{revokingGrant.role}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Organizational Scope</dt>
                <dd className="font-semibold text-ink">{revokingGrant.scope}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => setRevokingGrant(null)}>
                Cancel
              </Button>
              <Button
                onClick={confirmRevoke}
                className="bg-danger text-white hover:bg-danger/90"
              >
                Revoke Access
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
