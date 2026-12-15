import { useState } from 'react';
import type { Language, ToggleType } from '@/data/types';
import { getCvPath } from '@/data/utils';

export function useActiveToggle(lang: Language) {
  const [activeToggle, setActiveToggle] = useState<ToggleType>('platform');

  return { activeToggle, setActiveToggle, cvPath: getCvPath(activeToggle, lang) };
}
