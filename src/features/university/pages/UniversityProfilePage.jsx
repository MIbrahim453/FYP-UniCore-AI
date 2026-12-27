import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, Globe, Info, MapPin, Save, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import FormField from '../../../components/Forms/FormField';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import { MOCK_UNIVERSITY_PROFILE } from '../data/universityProfile.mock';

// The university profile API is not connected yet; data uses isolated mock fixtures.
const IS_SAMPLE_DATA = true;

const universityProfileSchema = z.object({
  name: z.string().trim().min(3, 'Enter the official university name.'),
  code: z.string().trim().min(2, 'Enter the institution code.'),
  institutionType: z.string().trim().min(2, 'Enter the institution type.'),
  officialDomain: z.string().trim().min(3, 'Enter the institutional domain.'),
  registrarEmail: z.string().trim().email('Enter a valid email address.'),
  phone: z.string().trim().min(5, 'Enter a valid phone number.'),
  website: z.string().trim().url('Enter a valid URL (including https://).'),
  address: z.string().trim().min(5, 'Enter the primary campus address.'),
  accreditationBody: z.string().trim().min(2, 'Enter the accreditation body.'),
  accreditationValidThrough: z.string().trim().min(4, 'Enter the valid-through year.'),
  mission: z.string().trim().max(500, 'Keep statement under 500 characters.').optional(),
});

export default function UniversityProfilePage() {
  const [notice, setNotice] = useState('');
  const profile = MOCK_UNIVERSITY_PROFILE;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(universityProfileSchema),
    defaultValues: {
      name: profile.name,
      code: profile.code,
      institutionType: profile.institutionType,
      officialDomain: profile.officialDomain,
      registrarEmail: profile.registrarEmail,
      phone: profile.phone,
      website: profile.website,
      address: profile.address,
      accreditationBody: profile.accreditationBody,
      accreditationValidThrough: profile.accreditationValidThrough,
      mission: profile.mission,
    },
    mode: 'onTouched',
  });

  const onSubmit = () => {
    const message = 'University profile API is not connected yet. No institutional settings were persisted.';
    setNotice(message);
    toast.info('University profile validated', { description: message });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">University Profile</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Manage institutional identity, accreditation metadata, campuses, and governance contacts.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button
          type="submit"
          form="university-profile-form"
          disabled={isSubmitting}
          className="self-start sm:self-auto"
        >
          <Save className="size-4" aria-hidden="true" />
          Save Profile
        </Button>
      </div>

      {/* Institutional Identity Banner */}
      <Card className="p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-navy text-lg font-bold text-white dark:bg-primary dark:text-on-primary">
              NU
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold text-ink">{profile.name}</h2>
                <Badge tone="success" dot>
                  {profile.accreditationStatus}
                </Badge>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-muted tabular">
                <span>Code: {profile.code}</span>
                <span>·</span>
                <span>Est. {profile.establishedYear}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Globe className="size-3.5" aria-hidden="true" />
                  {profile.officialDomain}
                </span>
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-4 lg:border-t-0 lg:pt-0">
            {profile.metrics.map((metric) => (
              <div key={metric.label} className="lg:text-right">
                <dt className="text-xs text-ink-muted">{metric.label}</dt>
                <dd className="mt-0.5 text-lg font-semibold text-ink tabular">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      {/* Main Split: Editable Form + Campuses & Governance */}
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card className="p-6">
          <form id="university-profile-form" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <fieldset className="space-y-4">
              <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
                Institutional Details
              </legend>

              <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <FormField
                  label="Official University Name"
                  required
                  registration={register('name')}
                  error={errors.name?.message}
                />
                <FormField
                  label="Institution Code"
                  required
                  className="tabular"
                  registration={register('code')}
                  error={errors.code?.message}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Institution Type"
                  required
                  registration={register('institutionType')}
                  error={errors.institutionType?.message}
                />
                <FormField
                  label="Institutional Email Domain"
                  required
                  registration={register('officialDomain')}
                  error={errors.officialDomain?.message}
                />
              </div>

              <FormField
                label="Institutional Mission & Overview"
                as="textarea"
                rows={3}
                registration={register('mission')}
                error={errors.mission?.message}
              />
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="w-full border-b border-line pb-3 text-base font-semibold text-ink">
                Contact &amp; Accreditation
              </legend>

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                  label="Registrar Email"
                  type="email"
                  required
                  registration={register('registrarEmail')}
                  error={errors.registrarEmail?.message}
                />
                <FormField
                  label="Main Phone"
                  type="tel"
                  required
                  className="tabular"
                  registration={register('phone')}
                  error={errors.phone?.message}
                />
                <FormField
                  label="Official Website"
                  type="url"
                  required
                  registration={register('website')}
                  error={errors.website?.message}
                />
              </div>

              <FormField
                label="Primary Address"
                required
                registration={register('address')}
                error={errors.address?.message}
              />

              <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <FormField
                  label="Accreditation Body"
                  required
                  registration={register('accreditationBody')}
                  error={errors.accreditationBody?.message}
                />
                <FormField
                  label="Valid Through"
                  required
                  className="tabular"
                  registration={register('accreditationValidThrough')}
                  error={errors.accreditationValidThrough?.message}
                />
              </div>
            </fieldset>

            {notice && (
              <p
                role="status"
                className="flex gap-2 rounded-btn bg-warning-container px-3.5 py-2.5 text-xs leading-5 text-on-warning-container"
              >
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {notice}
              </p>
            )}
          </form>
        </Card>

        <div className="space-y-5">
          {/* Campus Locations */}
          <Card className="p-6" aria-labelledby="campuses-title">
            <CardHeader
              titleId="campuses-title"
              title="Campus Locations"
              description="Registered institutional sites"
              action={
                <span className="grid size-8 place-items-center rounded-btn bg-primary-container text-primary">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
              }
            />

            <ul className="mt-4 divide-y divide-line">
              {profile.campuses.map((campus) => (
                <li key={campus.id} className="flex items-start justify-between gap-3 py-3.5 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{campus.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{campus.address}</p>
                    <p className="mt-1 text-xs font-medium text-ink-muted tabular">{campus.units}</p>
                  </div>
                  <Badge tone="success">{campus.status}</Badge>
                </li>
              ))}
            </ul>
          </Card>

          {/* Executive Governance */}
          <Card className="p-6" aria-labelledby="governance-contacts-title">
            <CardHeader
              titleId="governance-contacts-title"
              title="Executive Governance"
              description="Primary institutional authorities"
              action={
                <span className="grid size-8 place-items-center rounded-btn bg-primary-container text-primary">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
              }
            />

            <ul className="mt-4 divide-y divide-line">
              {profile.leadership.map((leader) => (
                <li key={leader.id} className="flex items-start gap-3 py-3.5 last:pb-0">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-btn bg-surface-elevated text-ink-muted">
                    <Building2 className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{leader.name}</p>
                    <p className="text-xs text-ink-muted">{leader.role}</p>
                    <p className="mt-0.5 truncate text-xs text-primary">{leader.email}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
