import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { Language } from '@/data/types';
import { createContactSchema, type ContactFormValues } from '@/features/contact/contactSchema';

type ContactFormProps = {
  lang?: Language;
  onSubmit?: (values: ContactFormValues) => Promise<void> | void;
};

const copy = {
  en: {
    title: 'Contact',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    submit: 'Get in touch',
    success: "Thanks for reaching out. I'll reply within 48h.",
  },
  es: {
    title: 'Contact',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    submit: 'Contactar',
    success: 'Gracias por escribir. Te responderé en 48 hs.',
  },
};

export function ContactForm({ lang = 'en', onSubmit }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(createContactSchema(lang)),
  });

  const submitForm = async (values: ContactFormValues) => {
    if (onSubmit) {
      await onSubmit(values);
    } else {
      console.info('Contact form submitted');
    }
    setSubmitted(true);
  };
  const content = copy[lang];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-10">
      <h2 id="contact-heading" className="mb-6 text-2xl font-semibold leading-tight">{content.title}</h2>
      <form noValidate onSubmit={handleSubmit(submitForm)} className="max-w-2xl space-y-4">
        <div>
          <label htmlFor="contact-name" className="mb-1 block">{content.name}</label>
          <input
            id="contact-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="min-h-11 w-full rounded-md border border-border bg-background-subtle px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            {...register('name')}
          />
          {errors.name && <p id="contact-name-error" role="alert" className="mt-1 text-sm text-danger">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1 block">{content.email}</label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="min-h-11 w-full rounded-md border border-border bg-background-subtle px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            {...register('email')}
          />
          {errors.email && <p id="contact-email-error" role="alert" className="mt-1 text-sm text-danger">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1 block">{content.message}</label>
          <textarea
            id="contact-message"
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="w-full rounded-md border border-border bg-background-subtle px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            {...register('message')}
          />
          {errors.message && <p id="contact-message-error" role="alert" className="mt-1 text-sm text-danger">{errors.message.message}</p>}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 rounded-lg border border-accent px-4 py-2 text-sm font-semibold text-accent transition-colors duration-150 ease-out hover:bg-background-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
        >
          {content.submit}
        </button>
        {submitted && <p role="status" className="text-sm text-accent">{content.success}</p>}
      </form>
    </section>
  );
}
