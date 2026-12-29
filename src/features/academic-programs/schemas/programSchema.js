import { z } from 'zod';
import {
  DEGREE_TYPES,
  PROGRAM_COORDINATORS,
  PROGRAM_DURATIONS,
  PROGRAM_STATUSES,
} from '../data/programs.mock';

export const programSchema = z.object({
  name: z.string().trim().min(3, 'Enter the program name.'),
  code: z
    .string()
    .trim()
    .min(2, 'Enter a program code (e.g., BS-CS).')
    .max(16, 'Code must be 16 characters or fewer.')
    .regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers, and hyphens only.'),
  degreeType: z.enum(DEGREE_TYPES, { message: 'Select a degree type.' }),
  duration: z.enum(PROGRAM_DURATIONS, { message: 'Select a program duration.' }),
  status: z.enum(PROGRAM_STATUSES, { message: 'Select a program status.' }),
  credits: z.coerce
    .number({ message: 'Enter valid credit hours.' })
    .int('Enter a whole number.')
    .min(18, 'Minimum is 18 credit hours.')
    .max(200, 'Maximum is 200 credit hours.'),
  coordinator: z.enum(PROGRAM_COORDINATORS, { message: 'Select a program coordinator.' }),
  overview: z.string().trim().max(500, 'Keep overview under 500 characters.').optional(),
});
