import { useState } from 'react';
import type { ReactNode } from 'react';
import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';
import { joinClasses } from '@/shared/utils/joinClasses';

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className }: RevealProps) {
  const [reducedMotion] = useState(() =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    disabled: reducedMotion,
    initialIsIntersecting: reducedMotion,
  });

  return (
    <div
      ref={ref}
      className={joinClasses(
        'motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0',
        isIntersecting ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
