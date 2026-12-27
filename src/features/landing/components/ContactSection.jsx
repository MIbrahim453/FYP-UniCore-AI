import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, Info, Send } from 'lucide-react';
import Reveal from '../../../components/Common/Reveal';
import FormField from '../../../components/Forms/FormField';
import { CONTACT_EMAIL } from '../../../config/env';
import { CONTACT_ROLES } from '../../../constants/landingContent';
import { contactSchema } from '../schemas/contactSchema';
import { buildContactMailto } from '../utils/buildContactMailto';

const DEFAULT_VALUES = { fullName: '', email: '', institution: '', role: '', message: '' };

export default function ContactSection() {
  const [prepared, setPrepared] = useState(false);
  const isConfigured = CONTACT_EMAIL.length > 0;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema), defaultValues: DEFAULT_VALUES, mode: 'onTouched' });

  const onSubmit = (values) => {
    if (!isConfigured) return;
    window.location.assign(buildContactMailto(CONTACT_EMAIL, values));
    setPrepared(true);
  };

  return (
    <section aria-labelledby="contact-title" className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface/95 p-5 shadow-pop backdrop-blur-sm sm:p-10">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Contact</p>
              <h2
                id="contact-title"
                className="mt-3 text-[28px] font-bold leading-9 tracking-[-0.35px] text-ink sm:text-4xl sm:leading-[44px]"
              >
                Ready to see <span className="text-primary">UniCore</span> in action?
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-ink-muted">
                Share a few details about your faculties, departments, and workflows to request an institutional
                walkthrough.
              </p>
            </div>

            <form id="contact-form" noValidate onSubmit={handleSubmit(onSubmit)} className="mt-8 border-t border-line pt-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Full name"
                  required
                  autoComplete="name"
                  registration={register('fullName')}
                  error={errors.fullName?.message}
                />
                <FormField
                  label="Work email"
                  type="email"
                  required
                  autoComplete="email"
                  registration={register('email')}
                  error={errors.email?.message}
                />
                <FormField
                  label="Institution"
                  required
                  autoComplete="organization"
                  registration={register('institution')}
                  error={errors.institution?.message}
                />
                <FormField
                  label="Your role"
                  as="select"
                  required
                  registration={register('role')}
                  error={errors.role?.message}
                >
                  <option value="" disabled className="bg-surface text-ink-muted">
                    Select a role
                  </option>
                  {CONTACT_ROLES.map((role) => (
                    <option key={role} value={role} className="bg-surface text-ink">
                      {role}
                    </option>
                  ))}
                </FormField>
                <div className="sm:col-span-2">
                  <FormField
                    label="Message"
                    as="textarea"
                    required
                    placeholder="Tell us about your faculties, departments, and the academic workflows you want to improve."
                    registration={register('message')}
                    error={errors.message?.message}
                  />
                </div>
              </div>

              {!isConfigured && (
                <p
                  className="mt-5 flex gap-2 rounded-btn bg-warning-container px-3.5 py-2.5 text-[13px] leading-5 text-on-warning-container"
                  role="status"
                >
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  The contact address has not been configured yet, so enquiries cannot be sent from this page.
                </p>
              )}

              {prepared && (
                <p
                  className="mt-5 flex gap-2 rounded-btn bg-success-container px-3.5 py-2.5 text-[13px] leading-5 text-on-success-container"
                  role="status"
                >
                  <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Your email app should open with the enquiry prepared. Send it from there to reach the team.
                </p>
              )}

              <div className="mt-6 flex justify-center">
                <button
                  type="submit"
                  disabled={!isConfigured || isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-opacity duration-100 ease-out hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Prepare enquiry email
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
