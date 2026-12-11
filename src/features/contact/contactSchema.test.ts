import { expect, it } from 'vitest';
import { createContactSchema } from '@/features/contact/contactSchema';

it('accepts a valid contact submission', () => {
  expect(createContactSchema('en').safeParse({
    name: 'Ariel Ruiz',
    email: 'ariel@example.com',
    message: 'I would like to discuss a project.',
  }).success).toBe(true);
});

it('rejects short names and messages and invalid email addresses', () => {
  const result = createContactSchema('en').safeParse({
    name: 'A',
    email: 'not-an-email',
    message: 'Too short',
  });

  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues.map(({ path }) => path[0])).toEqual(['name', 'email', 'message']);
  }
});
