import { ExperienceTimeline } from '@/features/experience/ExperienceTimeline';
import { ContactForm } from '@/features/contact/ContactForm';
import { Footer } from '@/features/footer/Footer';
import { Header } from '@/features/header/Header';
import { Hero } from '@/features/hero/Hero';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { StackSection } from '@/features/stack/StackSection';
import { ToggleBar } from '@/features/toggles/ToggleBar';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

export function App() {
  const language = useLanguage();
  const { activeToggle, setActiveToggle, cvPath } = useActiveToggle(language.lang);

  return (
    <div lang={language.lang} className="min-h-screen">
      <Header cvPath={cvPath} {...language} />
      <main className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Hero cvPath={cvPath} t={language.t} />
        <div className="border-t border-border py-12 sm:py-16 lg:py-20">
          <ToggleBar activeToggle={activeToggle} setActiveToggle={setActiveToggle} t={language.t} />
          <ExperienceTimeline activeToggle={activeToggle} lang={language.lang} t={language.t} />
        </div>
        <StackSection lang={language.lang} t={language.t} />
        <ProjectsSection lang={language.lang} t={language.t} />
        <ContactForm lang={language.lang} t={language.t} />
      </main>
      <Footer t={language.t} />
    </div>
  );
}
