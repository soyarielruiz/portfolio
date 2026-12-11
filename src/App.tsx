import { ExperienceTimeline } from '@/features/experience/ExperienceTimeline';
import { ContactForm } from '@/features/contact/ContactForm';
import { Footer } from '@/features/footer/Footer';
import { Header } from '@/features/header/Header';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { StackSection } from '@/features/stack/StackSection';
import { ToggleBar } from '@/features/toggles/ToggleBar';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

export function App() {
  const { activeToggle, setActiveToggle, cvPath } = useActiveToggle();
  const language = useLanguage();

  return (
    <div lang={language.lang} className="min-h-screen">
      <Header cvPath={cvPath} {...language} />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
          <ToggleBar activeToggle={activeToggle} setActiveToggle={setActiveToggle} t={language.t} />
          <ExperienceTimeline activeToggle={activeToggle} lang={language.lang} t={language.t} />
        </div>
        <StackSection t={language.t} />
        <ProjectsSection t={language.t} />
        <ContactForm lang={language.lang} t={language.t} />
      </main>
      <Footer t={language.t} />
    </div>
  );
}
