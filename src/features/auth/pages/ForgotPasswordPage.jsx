import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Info, Mail } from 'lucide-react';
import Logo from '../../../components/Common/Logo';
import FormField from '../../../components/Forms/FormField';
import AuthBrandPanel from '../components/AuthBrandPanel';
import AuthThemeButton from '../components/AuthThemeButton';
import SecurityProtocolCard from '../components/SecurityProtocolCard';
import { forgotPasswordSchema } from '../schemas/forgotPasswordSchema';

// Display copy from the approved screen design. The link validity window must be
// confirmed against the backend recovery policy once the endpoint exists.
const RECOVERY_STEPS = [
  'Enter your verified @university.edu email address.',
  'Open the single-use recovery link (valid for 15 minutes).',
  'Set a new password to restore workspace access.',
];

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
    mode: 'onTouched',
  });

  const onSubmit = () => {
    setNotice('Password recovery API is not connected yet. No recovery email was sent.');
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrandPanel
        badge="Account Recovery"
        eyebrow="Identity & Access Security"
        title="Verified account recovery for university personnel and students."
        description="Recovery links are time-limited, encrypted, and sent exclusively to your registered institutional email address."
      >
        <SecurityProtocolCard title="Institutional Security Protocol" steps={RECOVERY_STEPS} />
      </AuthBrandPanel>

      <main className="flex flex-col bg-surface px-4 py-4 sm:px-10 sm:py-6">
        {/* Top Bar: logo on small screens, theme toggle always */}
        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <div className="lg:hidden">
            <Logo />
          </div>
          <AuthThemeButton />
        </div>

        {/* Centered Recovery Form */}
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          <div className="mb-5 hidden lg:block">
            <Logo />
          </div>

          <h1 className="text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-[32px] sm:leading-10 sm:tracking-[-0.5px]">
            Forgot your password?
          </h1>
          <p className="mt-2 text-sm leading-[22px] text-ink-muted">
            Enter your institutional email address and we will send a recovery link to reset your password.
          </p>

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
            <FormField
              label="Institutional email"
              type="email"
              autoComplete="email"
              placeholder="name@university.edu"
              registration={register('email')}
              error={errors.email?.message}
            />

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
              Send recovery link
              <Mail className="size-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 border-t border-line pt-3 text-center">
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
