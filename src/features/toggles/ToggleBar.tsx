import { ToggleLabel } from '@/features/toggles/ToggleLabel';
import ToggleButton from '@/shared/ui/ToggleButton';
import type { ToggleType } from '@/data/types';
import type { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import './ToggleBar.css';

type ToggleBarProps = Pick<ReturnType<typeof useActiveToggle>, 'activeToggle' | 'setActiveToggle'>
  & Pick<ReturnType<typeof useLanguage>, 't'>;

const toggles: ToggleType[] = ['all', 'platform', 'ai-agentic', 'product-ecommerce', 'leadership'];

export function ToggleBar({ activeToggle, setActiveToggle, t }: ToggleBarProps) {
  return (
    <div className="scrollbar-hidden flex w-full min-w-0 flex-row items-start gap-2 self-start overflow-x-auto whitespace-nowrap px-1 py-2 md:flex-wrap md:overflow-visible">
      {toggles.map((toggle) => (
        <ToggleButton
          key={toggle}
          isActive={activeToggle === toggle}
          onClick={() => setActiveToggle(toggle)}
          className={`h-11 shrink-0 whitespace-nowrap !font-medium ${
            activeToggle === toggle ? '!text-foreground' : '!text-foreground-muted'
          }`}
        >
          <ToggleLabel toggle={toggle} t={t} />
        </ToggleButton>
      ))}
    </div>
  );
}
