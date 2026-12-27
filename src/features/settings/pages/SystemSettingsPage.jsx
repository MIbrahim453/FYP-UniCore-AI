import { useState } from 'react';
import { Bell, Info, Moon, Save, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { toast } from 'sonner';
import FormField from '../../../components/Forms/FormField';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import useTheme from '../../../hooks/useTheme';
import { cn } from '../../../utils/cn';

function SettingToggle({ label, description, checked, onChange, disabled = false }) {
  return (
    <label
      className={cn(
        'flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0',
        disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer',
      )}
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{label}</span>
        <span className="mt-0.5 block text-xs leading-5 text-ink-muted">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 rounded-sm border-line accent-brand"
      />
    </label>
  );
}

export default function SystemSettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [idleTimeout, setIdleTimeout] = useState('30');
  const [retentionYears, setRetentionYears] = useState('7');
  const [requireMfa, setRequireMfa] = useState(true);
  const [notifyApprovals, setNotifyApprovals] = useState(true);
  const [notifyConflicts, setNotifyConflicts] = useState(true);
  const [notifyAiAlerts, setNotifyAiAlerts] = useState(true);
  const [notice, setNotice] = useState('');

  const selectTheme = (targetTheme) => {
    if (theme !== targetTheme) toggleTheme();
  };

  const handleSave = (event) => {
    event.preventDefault();
    const message =
      'System settings API is not connected yet. Your theme preference is saved locally, but institutional policy settings were not persisted to the server.';
    setNotice(message);
    toast.info('Settings validated', { description: message });
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">System Settings</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Configure workspace appearance, security policies, notification preferences, and AI governance guardrails.
          </p>
        </div>

        <Button type="submit" form="system-settings-form" className="self-start sm:self-auto">
          <Save className="size-4" aria-hidden="true" />
          Save Settings
        </Button>
      </div>

      <form id="system-settings-form" onSubmit={handleSave} className="space-y-5">
        {/* Appearance */}
        <Card className="p-6" aria-labelledby="settings-appearance-title">
          <CardHeader
            titleId="settings-appearance-title"
            title="Appearance"
            description="Choose your preferred interface theme. Changes apply immediately."
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => selectTheme('light')}
              aria-pressed={theme === 'light'}
              className={cn(
                'flex items-center gap-3 rounded-lg border p-4 text-left transition-colors duration-100',
                theme === 'light'
                  ? 'border-primary bg-primary-container/35'
                  : 'border-line bg-surface hover:bg-surface-elevated',
              )}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-btn bg-primary-container text-primary">
                <Sun className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">Light Theme</span>
                <span className="block text-xs text-ink-muted">Crisp white and slate surfaces</span>
              </span>
              {theme === 'light' && <Badge tone="primary">Active</Badge>}
            </button>

            <button
              type="button"
              onClick={() => selectTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={cn(
                'flex items-center gap-3 rounded-lg border p-4 text-left transition-colors duration-100',
                theme === 'dark'
                  ? 'border-primary bg-primary-container/35'
                  : 'border-line bg-surface hover:bg-surface-elevated',
              )}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-btn bg-navy text-brand-light">
                <Moon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">Dark Theme</span>
                <span className="block text-xs text-ink-muted">Low-glare navy slate surfaces</span>
              </span>
              {theme === 'dark' && <Badge tone="primary">Active</Badge>}
            </button>
          </div>
        </Card>

        {/* Security & Session Policy */}
        <Card className="p-6" aria-labelledby="settings-security-title">
          <CardHeader
            titleId="settings-security-title"
            title="Security & Session Policy"
            description="Authentication timeouts and institutional audit retention"
            action={
              <span className="grid size-8 place-items-center rounded-btn bg-primary-container text-primary">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
            }
          />

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <FormField
              label="Idle Session Timeout"
              as="select"
              value={idleTimeout}
              onChange={(event) => {
                setIdleTimeout(event.target.value);
                setNotice('');
              }}
            >
              <option value="15" className="bg-surface text-ink">
                15 minutes
              </option>
              <option value="30" className="bg-surface text-ink">
                30 minutes (Recommended)
              </option>
              <option value="60" className="bg-surface text-ink">
                60 minutes
              </option>
            </FormField>

            <FormField
              label="Audit Log Retention"
              as="select"
              value={retentionYears}
              onChange={(event) => {
                setRetentionYears(event.target.value);
                setNotice('');
              }}
            >
              <option value="5" className="bg-surface text-ink">
                5 years
              </option>
              <option value="7" className="bg-surface text-ink">
                7 years (FERPA &amp; SOC 2)
              </option>
              <option value="10" className="bg-surface text-ink">
                10 years
              </option>
            </FormField>
          </div>

          <div className="mt-4 divide-y divide-line border-t border-line pt-4">
            <SettingToggle
              label="Require institutional MFA for administrative roles"
              description="Enforces multi-factor authentication for Super Admin, Dean, and Chairperson sign-ins."
              checked={requireMfa}
              onChange={(checked) => {
                setRequireMfa(checked);
                setNotice('');
              }}
            />
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6" aria-labelledby="settings-notifications-title">
          <CardHeader
            titleId="settings-notifications-title"
            title="Notifications & Escalations"
            description="Control operational alerts delivered to your workspace and institutional email"
            action={
              <span className="grid size-8 place-items-center rounded-btn bg-primary-container text-primary">
                <Bell className="size-4" aria-hidden="true" />
              </span>
            }
          />

          <div className="mt-4 divide-y divide-line">
            <SettingToggle
              label="Pending approval escalations"
              description="Notify when DMC batches, hiring caps, or academic calendars await Super Admin sign-off."
              checked={notifyApprovals}
              onChange={(checked) => {
                setNotifyApprovals(checked);
                setNotice('');
              }}
            />
            <SettingToggle
              label="Timetable & workload conflict alerts"
              description="Alert when room overlaps or faculty credit-hour overloads are flagged."
              checked={notifyConflicts}
              onChange={(checked) => {
                setNotifyConflicts(checked);
                setNotice('');
              }}
            />
            <SettingToggle
              label="AI advisory digests"
              description="Receive summaries of AI retention risk alerts and course allocation recommendations."
              checked={notifyAiAlerts}
              onChange={(checked) => {
                setNotifyAiAlerts(checked);
                setNotice('');
              }}
            />
          </div>
        </Card>

        {/* AI Governance Guardrails */}
        <Card className="border-ai/30 p-6" aria-labelledby="settings-ai-title">
          <CardHeader
            titleId="settings-ai-title"
            title="AI Governance & Human Oversight"
            description="Mandatory institutional safeguards enforced across all UniCore AI modules"
            action={
              <Badge tone="ai">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Enforced
              </Badge>
            }
          />

          <div className="mt-4 divide-y divide-line">
            <SettingToggle
              label="Require explicit human approval for AI lecturer allocations"
              description="AI rankings remain advisory only; authorized department leadership must review and confirm every assignment."
              checked
              disabled
              onChange={() => {}}
            />
            <SettingToggle
              label="Protect published results and DMC approvals from automated edits"
              description="Published academic records require a traceable institutional amendment workflow."
              checked
              disabled
              onChange={() => {}}
            />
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
      </form>
    </div>
  );
}
