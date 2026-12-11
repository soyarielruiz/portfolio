import { ToggleLabel } from '@/features/toggles/ToggleLabel';
import ToggleButton from '@/shared/ui/ToggleButton';
import type { ToggleType } from '@/data/types';
import type { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ToggleBarProps = Pick<ReturnType<typeof useActiveToggle>, 'activeToggle' | 'setActiveToggle'>
  & Pick<ReturnType<typeof useLanguage>, 't'>;

const toggles: ToggleType[] = ['all', 'platform', 'ai-agentic', 'product-ecommerce', 'leadership'];

export function ToggleBar({ activeToggle, setActiveToggle, t }: ToggleBarProps) {
  return (
    <div className="flex flex-wrap gap-2 self-start">
      {toggles.map((toggle) => (
        <ToggleButton
          key={toggle}
          isActive={activeToggle === toggle}
          onClick={() => setActiveToggle(toggle)}
        >
          <ToggleLabel toggle={toggle} t={t} />
        </ToggleButton>
      ))}
    </div>
  );
}
