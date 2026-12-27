import { z } from 'zod';

export const PASSWORD_REQUIREMENTS = [
  {
    id: 'length',
    label: 'At least 8 characters long',
    test: (value) => value.length >= 8,
  },
  {
    id: 'case',
    label: 'Contains uppercase and lowercase letters',
    test: (value) => /[A-Z]/.test(value) && /[a-z]/.test(value),
  },
  {
    id: 'numberOrSpecial',
    label: 'Includes at least one number or special character',
    test: (value) => /[\d\W_]/.test(value),
  },
];

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long.')
      .refine((val) => /[A-Z]/.test(val) && /[a-z]/.test(val), {
        message: 'Include both uppercase and lowercase letters.',
      })
      .refine((val) => /[\d\W_]/.test(val), {
        message: 'Include at least one number or special character.',
      }),
    confirmPassword: z.string().min(1, 'Re-enter your new password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });
