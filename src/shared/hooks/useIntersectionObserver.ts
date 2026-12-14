import { useEffect, useRef, useState } from 'react';

type IntersectionOptions = {
  once?: boolean;
  rootMargin?: string;
  initialIsIntersecting?: boolean;
  threshold?: number;
  disabled?: boolean;
};

export function useIntersectionObserver<T extends HTMLElement>({
  once = true,
  rootMargin = '0px',
  initialIsIntersecting = false,
  threshold = 0,
  disabled = false,
}: IntersectionOptions = {}) {
  const ref = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(initialIsIntersecting);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (disabled || typeof IntersectionObserver === 'undefined') {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      const meetsThreshold = entry.isIntersecting && entry.intersectionRatio >= threshold;
      setIsIntersecting(meetsThreshold);
      if (once && meetsThreshold) observer.disconnect();
    }, { rootMargin, threshold });

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold, disabled]);

  return { ref, isIntersecting };
}
