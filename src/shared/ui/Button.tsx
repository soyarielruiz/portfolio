import { joinClasses } from '@/shared/utils/joinClasses';
import type { ComponentPropsWithoutRef } from 'react';

type ButtonProps =
  | (ComponentPropsWithoutRef<'button'> & { href?: never })
  | (ComponentPropsWithoutRef<'a'> & { href: string });

export default function Button(props: ButtonProps) {
  const classes = joinClasses(
    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-accent px-4 py-2 text-sm font-semibold text-accent transition-colors duration-150 ease-out hover:bg-background-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none',
    props.className,
  );

  if (typeof props.href === 'string') {
    return <a {...props} className={classes} />;
  }

  return <button type="button" {...props} className={classes} />;
}
