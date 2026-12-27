import { z } from 'zod';
import { SESSION_FORM_STATUS_OPTIONS } from '../data/academicSessions.mock';

const semesterEntrySchema = z
  .object({
    id: z.string(),
    name: z.string(),
    note: z.string(),
    weeks: z.number(),
    startDate: z.string().min(1, 'Select a start date.'),
    endDate: z.string().min(1, 'Select an end date.'),
  })
  .refine((sem) => !sem.startDate || !sem.endDate || sem.endDate > sem.startDate, {
    message: 'End date must be after start date.',
    path: ['endDate'],
  });

export const academicSessionSchema = z
  .object({
    name: z.string().trim().min(3, 'Enter the academic session name.'),
    status: z.enum(SESSION_FORM_STATUS_OPTIONS, { message: 'Select a valid status.' }),
    startDate: z.string().min(1, 'Select a session start date.'),
    endDate: z.string().min(1, 'Select a session end date.'),
    setCurrent: z.boolean().optional(),
    semesters: z.array(semesterEntrySchema),
  })
  .refine((data) => !data.startDate || !data.endDate || data.endDate > data.startDate, {
    message: 'Session end date must be after start date.',
    path: ['endDate'],
  });
