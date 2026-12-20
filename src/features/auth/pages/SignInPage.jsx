import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Info, Moon, Sun } from 'lucide-react';
import Logo from '../../../components/Common/Logo';
import FormField from '../../../components/Forms/FormField';
import useTheme from '../../../hooks/useTheme';
import AuthBrandPanel from '../components/AuthBrandPanel';
import { signInSchema } from '../schemas/signInSchema';

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', remember: false },
    mode: 'onTouched',
  });

  const onSubmit = () => {
    setNotice('Authentication API is not connected yet. Your credentials were not sent.');
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrandPanel />

      <main className="flex flex-col bg-surface px-6 py-6 sm:px-10">
        {/* Top-right Theme Toggle */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 rounded-btn border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors duration-100 ease-out hover:text-ink"
          >
            {isDark ? <Sun className="size-3.5" aria-hidden="true" /> : <Moon className="size-3.5" aria-hidden="true" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* Centered Sign-In Form */}
        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-10">
          <Logo />

          <h1 className="mt-5 text-[32px] font-bold leading-10 tracking-[-0.5px] text-ink">Welcome Back</h1>
          <p className="mt-1.5 text-sm text-ink-muted">Sign in to access your university workspace.</p>

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
            <FormField
              label="Institutional email"
              type="email"
              autoComplete="email"
              placeholder="name@university.edu"
              registration={register('email')}
              error={errors.email?.message}
            />

            <div className="relative">
              <FormField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="pr-10"
                registration={register('password')}
                error={errors.password?.message}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-[34px] grid size-7 place-items-center rounded-sm text-ink-muted transition-colors duration-100 hover:text-ink"
              >
                {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 pt-0.5">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-muted">
                <input
                  type="checkbox"
                  {...register('remember')}
                  className="size-4 rounded-sm border-line accent-brand"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() => setNotice('Password reset is managed by your university IT administrator.')}
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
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
              Sign In
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-6 border-t border-line pt-5 text-center text-xs text-ink-muted">
            Need institutional access?{' '}
            <Link to="/#contact" className="font-medium text-primary hover:underline">
              Contact your IT administrator
            </Link>
          </p>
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
