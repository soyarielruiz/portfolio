import type { ToggleType } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ToggleLabelProps = Pick<ReturnType<typeof useLanguage>, 't'> & {
  toggle: ToggleType;
};

export function ToggleLabel({ toggle, t }: ToggleLabelProps) {
  const key = `toggles.${toggle}` as const;
  return <>{t(key)}</>;
}
