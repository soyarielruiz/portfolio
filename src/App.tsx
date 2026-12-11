import { ExperienceTimeline } from '@/features/experience/ExperienceTimeline';
import { Header } from '@/features/header/Header';
import { ToggleBar } from '@/features/toggles/ToggleBar';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

export function App() {
  const { activeToggle, setActiveToggle, cvPath } = useActiveToggle();
  const language = useLanguage();

  return (
    <div lang={language.lang} className="min-h-screen">
      <Header cvPath={cvPath} {...language} />
      <main className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10 lg:px-8">
        <ToggleBar activeToggle={activeToggle} setActiveToggle={setActiveToggle} t={language.t} />
        <ExperienceTimeline activeToggle={activeToggle} lang={language.lang} t={language.t} />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-5xl px-4 py-4 text-sm text-foreground-muted sm:px-6 lg:px-8">
          TODO: Footer
        </div>
      </footer>
    </div>
  );
}
