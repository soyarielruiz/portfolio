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

it('does not observe an element when observation is disabled', () => {
  const observer = vi.fn();
  vi.stubGlobal('IntersectionObserver', observer);

  function ObserverHarness() {
    const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ disabled: true });
    return <div ref={ref}>{String(isIntersecting)}</div>;
  }

  render(<ObserverHarness />);
  expect(observer).not.toHaveBeenCalled();
  expect(screen.getByText('true')).toBeTruthy();
});

it('waits for the requested intersection threshold before revealing an element', () => {
  let reportIntersection: IntersectionObserverCallback | undefined;
  const disconnect = vi.fn();
  class MockIntersectionObserver {
    constructor(callback: IntersectionObserverCallback) {
      reportIntersection = callback;
    }
    observe = vi.fn();
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

  function ObserverHarness() {
    const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });
    return <div ref={ref}>{String(isIntersecting)}</div>;
  }

  render(<ObserverHarness />);
  const element = screen.getByText('false');
  const entry: IntersectionObserverEntry = {
    target: element,
    isIntersecting: true,
    intersectionRatio: 0.05,
    boundingClientRect: new DOMRect(),
    intersectionRect: new DOMRect(),
    rootBounds: null,
    time: 0,
  };
  act(() => reportIntersection?.([entry], {} as IntersectionObserver));
  expect(screen.getByText('false')).toBeTruthy();
  expect(disconnect).not.toHaveBeenCalled();

  act(() => reportIntersection?.([{ ...entry, intersectionRatio: 0.1 }], {} as IntersectionObserver));
  expect(screen.getByText('true')).toBeTruthy();
  expect(disconnect).toHaveBeenCalledOnce();
});
