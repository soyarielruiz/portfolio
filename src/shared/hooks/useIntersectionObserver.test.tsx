import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('reveals an element once the observer reports it intersecting', () => {
  let reportIntersection: IntersectionObserverCallback | undefined;

  class MockIntersectionObserver implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds: number[] = [];

    constructor(callback: IntersectionObserverCallback) {
      reportIntersection = callback;
    }

    observe = vi.fn();
    disconnect = vi.fn();
    unobserve = vi.fn();
    takeRecords = () => [];
  }

  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

  function ObserverHarness() {
    const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>();
    return <div ref={ref}>{String(isIntersecting)}</div>;
  }

  render(<ObserverHarness />);
  const element = screen.getByText('false');
  expect(element).toBeTruthy();

  const entry: IntersectionObserverEntry = {
    target: element,
    isIntersecting: true,
    intersectionRatio: 1,
    boundingClientRect: new DOMRect(),
    intersectionRect: new DOMRect(),
    rootBounds: null,
    time: 0,
  };
  act(() => reportIntersection?.([entry], {} as IntersectionObserver));

  expect(screen.getByText('true')).toBeTruthy();
});
