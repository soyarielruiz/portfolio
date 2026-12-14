import { useEffect, useRef, useState } from 'react';

type IntersectionOptions = {
  once?: boolean;
  rootMargin?: string;
  initialIsIntersecting?: boolean;
};

export function useIntersectionObserver<T extends HTMLElement>({
  once = true,
  rootMargin = '0px',
  initialIsIntersecting = false,
}: IntersectionOptions = {}) {
  const ref = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(initialIsIntersecting);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      setIsIntersecting(entry.isIntersecting);
      if (once && entry.isIntersecting) observer.disconnect();
    }, { rootMargin });

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return { ref, isIntersecting };
}
