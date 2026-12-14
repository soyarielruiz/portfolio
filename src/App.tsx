import { lazy, Suspense } from 'react';
import { ExperienceTimeline } from '@/features/experience/ExperienceTimeline';
import { ContactForm } from '@/features/contact/ContactForm';
import { Footer } from '@/features/footer/Footer';
import { Header } from '@/features/header/Header';
import { Hero } from '@/features/hero/Hero';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { StackSection } from '@/features/stack/StackSection';
import { ToggleBar } from '@/features/toggles/ToggleBar';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';
import { useLanguage } from '@/shared/hooks/useLanguage';

const Principles = lazy(() =>
  import('@/features/principles/Principles').then((module) => ({ default: module.Principles })),
);

export function App() {
  const language = useLanguage();
  const { activeToggle, setActiveToggle, cvPath } = useActiveToggle(language.lang);
  const heroEnd = useIntersectionObserver<HTMLDivElement>({ once: false, initialIsIntersecting: true });
  const principles = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });
  const headerVisible = typeof IntersectionObserver === 'undefined' || !heroEnd.isIntersecting;
  const principlesSkeleton = (
    <div aria-busy="true" className="border-t border-border py-12 md:py-20">
      <div aria-hidden="true">
        <div className="mb-8 h-8 w-48 rounded-xl bg-background-subtle" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <div key={item} className="min-h-64 rounded-xl bg-background-subtle" />)}
        </div>
      </div>
    </div>
  );

  return (
    <div lang={language.lang} className="min-h-screen">
      <Header cvPath={cvPath} isVisible={headerVisible} t={language.t} />
      <main className="mx-auto w-full max-w-[960px] px-6">
        <Hero cvPath={cvPath} {...language} />
        <div ref={heroEnd.ref} aria-hidden="true" className="h-px" />
        <div className="border-t border-border py-12 md:py-20">
          <ToggleBar activeToggle={activeToggle} setActiveToggle={setActiveToggle} t={language.t} />
          <ExperienceTimeline activeToggle={activeToggle} lang={language.lang} t={language.t} />
        </div>
        <div ref={principles.ref} aria-busy={!principles.isIntersecting}>
          {principles.isIntersecting
            ? <Suspense fallback={principlesSkeleton}><Principles lang={language.lang} t={language.t} /></Suspense>
            : principlesSkeleton}
        </div>
        <StackSection lang={language.lang} t={language.t} />
        <ProjectsSection lang={language.lang} t={language.t} />
        <ContactForm lang={language.lang} t={language.t} />
      </main>
      <Footer t={language.t} />
    </div>
  );
}
