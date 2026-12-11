import { z } from 'zod';
import type { Language } from '@/data/types';

export function createContactSchema(lang: Language) {
  return z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
    email: z.string().trim().email(
      lang === 'es' ? 'Ese email no parece válido.' : "That email doesn't look right.",
    ),
    message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
