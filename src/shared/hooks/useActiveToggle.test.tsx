import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getCvPath } from '@/data/utils';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';

afterEach(cleanup);

describe('useActiveToggle', () => {
  it('starts on all and updates the CV path when the toggle changes', () => {
    const { result } = renderHook(() => useActiveToggle());

    expect(result.current.activeToggle).toBe('all');
    expect(result.current.cvPath).toBe(getCvPath('platform'));

    act(() => result.current.setActiveToggle('ai-agentic'));
    expect(result.current.activeToggle).toBe('ai-agentic');
    expect(result.current.cvPath).toBe(getCvPath('ai-agentic'));

    act(() => result.current.setActiveToggle('leadership'));
    expect(result.current.activeToggle).toBe('leadership');
    expect(result.current.cvPath).toBe(getCvPath('leadership'));

    act(() => result.current.setActiveToggle('all'));
    expect(result.current.activeToggle).toBe('all');
    expect(result.current.cvPath).toBe(getCvPath('platform'));
  });
});
