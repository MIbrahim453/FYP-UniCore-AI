import { z } from 'zod';
import { CONTACT_ROLES } from '../../../constants/landingContent';

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name.').max(80, 'Name must be 80 characters or fewer.'),
  email: z.string().trim().email('Enter a valid email address.'),
  institution: z.string().trim().min(2, 'Enter your institution name.').max(120, 'Institution must be 120 characters or fewer.'),
  role: z.enum(CONTACT_ROLES, { message: 'Select the option that best describes you.' }),
  message: z
    .string()
    .trim()
    .min(20, 'Tell us a little more (at least 20 characters).')
    .max(1500, 'Message must be 1,500 characters or fewer.'),
});
