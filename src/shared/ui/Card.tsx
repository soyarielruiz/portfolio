import { joinClasses } from '@/shared/utils/joinClasses';
import type { ComponentPropsWithoutRef } from 'react';

export default function Card({ className, ...props }: ComponentPropsWithoutRef<'article'>) {
  return (
    <article
      className={joinClasses(
        'rounded-xl border border-border bg-[var(--bg-card)] p-5 motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-[var(--border-strong)] motion-safe:hover:shadow-[0_8px_24px_color-mix(in_srgb,var(--accent)_12%,transparent)] md:p-8',
        className,
      )}
      {...props}
    />
  );
}
