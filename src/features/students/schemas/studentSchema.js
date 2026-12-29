import { z } from 'zod';
import {
  CS_PROGRAMS,
  DEPARTMENT_ADVISORS,
  STUDENT_SEMESTERS,
  STUDENT_STATUS_OPTIONS,
} from '../data/students.mock';

export const studentSchema = z.object({
  name: z.string().trim().min(2, 'Enter the student full name.'),
  rollId: z
    .string()
    .trim()
    .min(4, 'Enter a valid roll / registration ID.')
    .regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers, and hyphens only.'),
  email: z.string().trim().min(1, 'Enter an institutional email.').email('Enter a valid email address.'),
  phone: z.string().trim().max(40, 'Phone number is too long.').optional(),
  program: z.enum(CS_PROGRAMS, { message: 'Select an academic program.' }),
  semester: z.enum(STUDENT_SEMESTERS, { message: 'Select the current semester.' }),
  cohort: z.string().trim().min(4, 'Enter the admission cohort (e.g., Fall 2024).'),
  advisor: z.enum(DEPARTMENT_ADVISORS, { message: 'Select a faculty advisor.' }),
  academicStatus: z.enum(STUDENT_STATUS_OPTIONS, { message: 'Select an academic status.' }),
});
