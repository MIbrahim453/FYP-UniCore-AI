import { z } from 'zod';
import {
  FACULTY_ASSIGNMENT_STATUSES,
  FACULTY_RANKS,
  FACULTY_SHIFT_OPTIONS,
} from '../data/departmentFaculty.mock';

export const facultyMemberSchema = z.object({
  name: z.string().trim().min(3, 'Enter the faculty member full name.'),
  email: z.string().trim().min(1, 'Enter an institutional email.').email('Enter a valid email address.'),
  rank: z.enum(FACULTY_RANKS, { message: 'Select an academic rank.' }),
  specialization: z.string().trim().min(2, 'Enter a teaching specialization.'),
  maxCreditHours: z.coerce
    .number({ message: 'Enter valid credit hours.' })
    .int('Enter a whole number.')
    .min(3, 'Minimum is 3 credit hours.')
    .max(30, 'Maximum is 30 credit hours.'),
  maxCourses: z.coerce
    .number({ message: 'Enter a valid course count.' })
    .int('Enter a whole number.')
    .min(1, 'Minimum is 1 course.')
    .max(10, 'Maximum is 10 courses.'),
  assignmentStatus: z.enum(FACULTY_ASSIGNMENT_STATUSES, { message: 'Select an assignment status.' }),
  preferredShift: z.enum(FACULTY_SHIFT_OPTIONS, { message: 'Select a preferred teaching shift.' }),
});
