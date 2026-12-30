import { z } from 'zod';

export const departmentSchema = z.object({
  name: z.string().trim().min(3, 'Enter the department name.'),
  code: z
    .string()
    .trim()
    .min(2, 'Enter a department code (e.g., DEPT-RAS).')
    .max(20, 'Code must be 20 characters or fewer.')
    .regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers, and hyphens only.'),
  parentFacultyId: z.string().trim().min(1, 'Select a parent faculty.'),
  status: z.string().trim().optional(),
  description: z.string().trim().max(500, 'Keep description under 500 characters.').optional(),
  email: z.string().trim().min(1, 'Enter a department email.').email('Enter a valid email address.'),
  phone: z.string().trim().max(40, 'Phone number is too long.').optional(),
  officeLocation: z.string().trim().max(120, 'Keep office location under 120 characters.').optional(),
  leadershipRole: z.string().trim().optional(),
  leaderUserId: z.string().trim().optional(),
});
