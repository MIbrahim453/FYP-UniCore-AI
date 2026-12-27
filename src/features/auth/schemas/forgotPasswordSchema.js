import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  email: z.string().trim().min(1, 'Enter your institutional email.').email('Enter a valid email address.'),
});
