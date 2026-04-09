'use client';

import { useCallback, useEffect, useState } from 'react';

interface UseInViewParams {
  rootMargin?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

export function useInView({
  rootMargin = '0px 0px -12% 0px',
  threshold = 0.12,
  triggerOnce = true,
}: UseInViewParams = {}) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  const ref = useCallback((el: HTMLElement | null) => {
    setNode(el);
  }, []);

  useEffect(() => {
    if (!node) {
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, rootMargin, threshold, triggerOnce]);

  return { ref, isInView };
}
