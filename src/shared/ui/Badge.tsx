import { joinClasses } from '@/shared/utils/joinClasses';
import type { ComponentPropsWithoutRef } from 'react';

export default function Badge({ className, ...props }: ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      className={joinClasses('inline-block rounded-full border border-border px-3 py-1 font-mono text-[13px] text-foreground-muted', className)}
      {...props}
    />
  );
}
