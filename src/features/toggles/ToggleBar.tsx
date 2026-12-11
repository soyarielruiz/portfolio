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
    <div className="flex w-full min-w-0 flex-row items-start gap-2 self-start overflow-x-auto px-1 py-2 md:flex-wrap">
      {toggles.map((toggle) => (
        <ToggleButton
          key={toggle}
          isActive={activeToggle === toggle}
          onClick={() => setActiveToggle(toggle)}
          className={`h-11 shrink-0 whitespace-nowrap !rounded-md !font-medium ${
            activeToggle === toggle
              ? '!text-black'
              : '!text-foreground-muted'
          }`}
        >
          <ToggleLabel toggle={toggle} t={t} />
        </ToggleButton>
      ))}
    </div>
  );
}
