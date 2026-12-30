import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Check, CircleCheck, Info, Lock } from 'lucide-react';
import Logo from '../../../components/Common/Logo';
import FormField from '../../../components/Forms/FormField';
import AuthBrandPanel from '../components/AuthBrandPanel';
import AuthThemeButton from '../components/AuthThemeButton';
import { PASSWORD_REQUIREMENTS, resetPasswordSchema } from '../schemas/resetPasswordSchema';

export default function ResetPasswordPage() {
  const [notice, setNotice] = useState('');

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
    mode: 'onTouched',
  });

  const passwordValue = useWatch({ control, name: 'password', defaultValue: '' });
  const hasTypedPassword = passwordValue.length > 0;

  const onSubmit = () => {
    setNotice('Password reset API is not connected yet. Your password was not updated.');
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrandPanel
        badge="Credential Update"
        eyebrow="Institutional Password Policy"
        title="Protect university records with strong credentials."
        description="Your new password is encrypted immediately and applies across all UniCore academic, faculty, and document portals."
      >
        <div className="rounded-xl border border-white/10 bg-navy-2/90 p-5">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <Lock className="size-4 shrink-0 text-brand-light" aria-hidden="true" />
            <p className="text-sm font-semibold text-white">FERPA &amp; SOC 2 Standards</p>
          </div>
          <p className="mt-3.5 text-xs leading-5 text-slate-300">
            Active sessions on other devices will be signed out automatically once your password is updated.
          </p>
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

        {/* Centered Reset Password Form */}
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          <h1 className="text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-[32px] sm:leading-10 sm:tracking-[-0.5px]">
            Reset your password
          </h1>
          <p className="mt-2 text-sm leading-[22px] text-ink-muted">
            Choose a strong password to secure your UniCore university workspace.
          </p>

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
            <FormField
              label="New password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter new password"
              registration={register('password')}
              error={errors.password?.message}
            />

            <FormField
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter new password"
              registration={register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />

            {/* Password requirements card */}
            <div className="rounded-lg border border-line bg-surface-elevated p-4">
              <p className="text-xs font-semibold text-ink">Password requirements</p>
              <ul className="mt-2.5 space-y-1.5" aria-label="Password requirements">
                {PASSWORD_REQUIREMENTS.map((req) => {
                  const satisfied = hasTypedPassword && req.test(passwordValue);
                  const iconColor = !hasTypedPassword
                    ? 'text-primary'
                    : satisfied
                      ? 'text-success'
                      : 'text-ink-muted/60';
                  const textColor = satisfied ? 'text-ink' : 'text-ink-muted';

                  return (
                    <li key={req.id} className={`flex items-center gap-2 text-xs leading-5 ${textColor}`}>
                      <Check className={`size-3.5 shrink-0 transition-colors duration-100 ${iconColor}`} aria-hidden="true" />
                      <span>{req.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {notice && (
              <p
                role="status"
                className="flex gap-2 rounded-btn bg-warning-container px-3 py-2.5 text-xs leading-5 text-on-warning-container"
              >
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-100 ease-out hover:opacity-90 disabled:opacity-50"
            >
              Reset password
              <CircleCheck className="size-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 border-t border-line pt-4 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Back to login
            </Link>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="tabular lg:hidden">© 2026 UniCore</span>
          <Link to="/#contact" className="hidden transition-colors duration-100 hover:text-ink lg:inline">
            IT Helpdesk
          </Link>
          <span className="tabular">v4.2 Enterprise</span>
        </div>
      </main>
    </div>
  );
}
