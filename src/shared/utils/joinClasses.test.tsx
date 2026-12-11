import { describe, expect, it } from 'vitest';
import { joinClasses } from '@/shared/utils/joinClasses';

describe('joinClasses', () => {
  it('joins provided class names in order', () => {
    expect(joinClasses('flex', 'items-center', 'gap-4')).toBe('flex items-center gap-4');
  });

  it('omits empty and conditional class names', () => {
    expect(joinClasses('flex', false, null, undefined, '', 'gap-4')).toBe('flex gap-4');
  });

  it('returns an empty string when there are no class names', () => {
    expect(joinClasses()).toBe('');
  });
});
