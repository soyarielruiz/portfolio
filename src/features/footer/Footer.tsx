export function Footer() {
  return (
    <footer className="mt-10 border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-foreground-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Ariel Ruiz</p>
        <nav aria-label="Contact links" className="flex flex-wrap gap-x-4 gap-y-2">
          <a className="inline-flex min-h-11 items-center underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" href="mailto:soyarielruiz@gmail.com">Email</a>
          <a className="inline-flex min-h-11 items-center underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" href="https://linkedin.com/in/ariel-ruiz">LinkedIn</a>
          <a className="inline-flex min-h-11 items-center underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" href="https://github.com/soyarielruiz">GitHub</a>
        </nav>
        <p>Built with Vite + React + Tailwind</p>
      </div>
    </footer>
  );
}
