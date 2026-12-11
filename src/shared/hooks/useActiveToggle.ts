import { useState } from 'react';
import type { ToggleType } from '@/data/types';
import { getCvPath } from '@/data/utils';

export function useActiveToggle() {
  const [activeToggle, setActiveToggle] = useState<ToggleType>('all');

  return { activeToggle, setActiveToggle, cvPath: getCvPath(activeToggle) };
}
