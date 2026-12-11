export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-base font-semibold leading-tight text-foreground">Ariel Ruiz</p>
          <span className="flex min-h-11 items-center text-sm text-foreground-muted">
            TODO: Language Toggle
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-foreground-muted">TODO: Hero Section</p>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-5xl px-4 py-4 text-sm text-foreground-muted sm:px-6 lg:px-8">
          TODO: Footer
        </div>
      </footer>
    </div>
  );
}
