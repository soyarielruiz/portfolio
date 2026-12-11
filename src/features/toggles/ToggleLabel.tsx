import { dictionary } from '@/data/i18n';
import type { ToggleType } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ToggleLabelProps = Pick<ReturnType<typeof useLanguage>, 't'> & {
  toggle: ToggleType;
};

export function ToggleLabel({ toggle, t }: ToggleLabelProps) {
  const key = `toggles.${toggle}` as const;
  const label = t(key);
  return <>{label === 'TODO: copy pending' ? `${dictionary.en[key]} - ${label}` : label}</>;
}
