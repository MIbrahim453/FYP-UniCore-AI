import { z } from 'zod';
import { FACULTY_STATUSES } from '../data/faculties.mock';

export const facultySchema = z.object({
  name: z.string().trim().min(3, 'Enter the full faculty name.'),
  code: z
    .string()
    .trim()
    .min(2, 'Enter a faculty code (e.g., ENG-01).')
    .max(16, 'Code must be 16 characters or fewer.')
    .regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers, and hyphens only.'),
  description: z.string().trim().max(500, 'Keep description under 500 characters.').optional(),
  dean: z.string().trim().optional(),
  status: z.enum(FACULTY_STATUSES, { message: 'Select a valid status.' }),
  email: z.string().trim().min(1, 'Enter an official faculty email.').email('Enter a valid email address.'),
  phone: z.string().trim().max(40, 'Phone number is too long.').optional(),
  officeLocation: z.string().trim().max(120, 'Keep building & room under 120 characters.').optional(),
});
