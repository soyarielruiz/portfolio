import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { dictionary } from '@/data/i18n';
import { createContactSchema, type ContactFormValues } from '@/features/contact/contactSchema';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// Public key by design (Web3Forms): safe to expose client-side.
// Configure spam protection with Turnstile and allowed domains.
const WEB3FORMS_ACCESS_KEY = '0afa2e85-f3fc-420d-89d7-5bbf1c99249e';

type ContactFormProps = {
  lang?: Language;
  t?: ReturnType<typeof useLanguage>['t'];
};

const errorKeys = [
  'contact.error.required',
  'contact.error.nameMin',
  'contact.error.email',
  'contact.error.messageMin',
] as const;

export function ContactForm({ lang = 'en', t = (key) => dictionary[lang][key] }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [successVersion, setSuccessVersion] = useState(0);
  const [submitError, setSubmitError] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(createContactSchema()),
  });

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => setSubmitted(false), 5000);
    return () => window.clearTimeout(timer);
  }, [submitted, successVersion]);

  function errorMessage(message: string | undefined) {
    const key = errorKeys.find((errorKey) => errorKey === message);
    if (!key) throw new Error(`Unexpected contact validation error: ${message}`);
    return t(key);
  }

  async function submitForm(values: ContactFormValues) {
    setSubmitted(false);
    setSubmitError(false);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio contact: ${values.name}`,
          from_name: 'Ariel Ruiz Portfolio',
          ...values,
        }),
      });
      if (!response.ok) throw new Error(`Web3Forms request failed: ${response.status}`);
      const result: { success?: boolean } = await response.json();
      if (result.success !== true) throw new Error('Web3Forms rejected the submission');
      reset();
      setSubmitted(true);
      setSuccessVersion((version) => version + 1);
    } catch {
      setSubmitError(true);
    }
  }

  const inputClass = 'min-h-11 w-full rounded-xl border border-border bg-background-subtle px-4 py-2 text-foreground focus:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';
  const labelClass = 'mb-1 block text-sm font-medium text-foreground';
  const errorClass = 'mt-1 text-xs text-danger';

  return (
    <Reveal>
      <section id="contact" aria-labelledby="contact-heading" className="border-t border-border py-12 md:py-20">
        <h2 id="contact-heading" className="mb-8 text-2xl font-semibold leading-[1.2] text-foreground md:text-[28px]">{t('contact')}</h2>
        <form noValidate onSubmit={handleSubmit(submitForm)} className="max-w-2xl space-y-5">
          <div className="space-y-1">
            <label htmlFor="contact-name" className={labelClass}>{t('contact.name')}</label>
            <input id="contact-name" autoComplete="name" aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputClass} {...register('name')} />
            {errors.name && <p id="contact-name-error" role="alert" className={errorClass}>{errorMessage(errors.name.message)}</p>}
          </div>
          <div className="space-y-1">
            <label htmlFor="contact-email" className={labelClass}>{t('contact.email')}</label>
            <input id="contact-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputClass} {...register('email')} />
            {errors.email && <p id="contact-email-error" role="alert" className={errorClass}>{errorMessage(errors.email.message)}</p>}
          </div>
          <div className="space-y-1">
            <label htmlFor="contact-message" className={labelClass}>{t('contact.message')}</label>
            <textarea id="contact-message" rows={5} aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={inputClass} {...register('message')} />
            {errors.message && <p id="contact-message-error" role="alert" className={errorClass}>{errorMessage(errors.message.message)}</p>}
          </div>
          <button type="submit" disabled={isSubmitting}
            className="min-h-11 w-full rounded-xl border border-border bg-background-subtle px-4 py-2 font-medium text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50">
            {t(isSubmitting ? 'contact.submitting' : 'contact.submit')}
          </button>
          {submitted && <p role="status" className="py-4 text-center font-medium text-foreground">{t('contact.success')}</p>}
          {submitError && <p role="alert" className="text-sm text-danger">{t('contact.error.submit')}</p>}
        </form>
        <a className="mt-4 inline-flex min-h-11 items-center text-foreground underline hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" href="mailto:soyarielruiz@gmail.com">
          {t('footer.emailFallback')}
        </a>
      </section>
    </Reveal>
  );
}
