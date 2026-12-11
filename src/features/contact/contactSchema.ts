import { z } from 'zod';

export function createContactSchema() {
  return z.object({
    name: z.string().trim().min(1, 'contact.error.required').min(2, 'contact.error.nameMin'),
    email: z.string().trim().min(1, 'contact.error.required').email('contact.error.email'),
    message: z.string().trim().min(1, 'contact.error.required').min(10, 'contact.error.messageMin'),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
