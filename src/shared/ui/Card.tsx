import { joinClasses } from '@/shared/utils/joinClasses';
import type { ComponentPropsWithoutRef } from 'react';

export default function Card({ className, ...props }: ComponentPropsWithoutRef<'article'>) {
  return (
    <article
      className={joinClasses('rounded-lg border border-border bg-background-subtle p-4 sm:p-6', className)}
      {...props}
    />
  );
}
