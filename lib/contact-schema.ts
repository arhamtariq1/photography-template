import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(6, 'Enter a valid phone number'),
  message: z.string().min(10, 'Tell us a bit more (at least 10 characters)'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
