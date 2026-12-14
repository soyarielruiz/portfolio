import { joinClasses } from '@/shared/utils/joinClasses';
import type { ComponentPropsWithoutRef } from 'react';

type ToggleButtonProps = ComponentPropsWithoutRef<'button'> & {
  isActive: boolean;
};

export default function ToggleButton({ isActive, className, ...props }: ToggleButtonProps) {
  return (
    <button
      type="button"
      {...props}
      aria-pressed={isActive}
      className={joinClasses(
        'min-h-11 min-w-11 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none',
        isActive
          ? 'border-[var(--border-strong)] bg-background-subtle text-foreground'
          : 'border-border text-foreground hover:bg-background-subtle',
        className,
      )}
    />
  );
}
