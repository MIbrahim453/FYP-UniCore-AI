import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import Logo from '../../../components/Common/Logo';
import AuthBrandPanel from '../components/AuthBrandPanel';
import AuthThemeButton from '../components/AuthThemeButton';

// Default display copy from the approved screen design. The idle timeout
// duration and reason should be supplied by the backend session policy once connected.
const DEFAULT_TIMEOUT_REASON = 'Inactivity (30m)';

export default function SessionExpiredPage() {
  const location = useLocation();
  const reason = location.state?.reason || DEFAULT_TIMEOUT_REASON;
  const loginState = location.state?.from ? { from: location.state.from } : undefined;

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrandPanel
        badge="Session Protection"
        eyebrow="Automated Idle Timeout"
        title="Protecting student and institutional records from unattended access."
        description="UniCore automatically ends inactive sessions after 30 minutes to maintain FERPA compliance across shared campus workstations."
      >
        <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-navy-2/90 p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-btn bg-brand/25 text-brand-light">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Your recent work is safe</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-300">
              Sign in again to resume where you left off.
            </p>
          </div>
        </div>
      </AuthBrandPanel>

      <main className="flex flex-col bg-surface px-4 py-4 sm:px-10 sm:py-6">
        {/* Top Bar: logo on small screens, theme toggle always */}
        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <div className="lg:hidden">
            <Logo />
          </div>
          <AuthThemeButton />
        </div>

        {/* Centered Session Expired Notice */}
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          <span className="grid size-12 place-items-center rounded-lg bg-warning-container text-warning">
            <Clock className="size-6" aria-hidden="true" />
          </span>

          <h1 className="mt-5 text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-[32px] sm:leading-10 sm:tracking-[-0.5px]">
            Your session has expired
          </h1>
          <p className="mt-2.5 text-sm leading-[22px] text-ink-muted">
            For your institutional security, you were automatically signed out after 30 minutes of inactivity. Please
            sign in again to access your university workspace.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface-elevated px-4 py-3">
            <span className="text-xs font-medium text-ink-muted">Session timeout reason</span>
            <span className="rounded-sm bg-warning-container px-2.5 py-1 text-xs font-semibold text-on-warning-container tabular">
              {reason}
            </span>
          </div>

          <Link
            to="/login"
            state={loginState}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-100 ease-out hover:opacity-90"
          >
            Sign in again
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Bottom Footer Row */}
        <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
          <Link to="/" className="inline-flex items-center gap-1.5 transition-colors duration-100 hover:text-ink">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to UniCore Home
          </Link>
          <span className="tabular">v4.2 Enterprise</span>
        </div>
      </main>
    </div>
  );
}
