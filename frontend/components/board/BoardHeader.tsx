export function BoardHeader({ title }: { title: string }) {
  return (
    <header className="bg-navy-dark text-white shadow-md">
      <div className="brand-gradient-bar h-1.5" />
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-4">
          <span
            className="brand-gradient-text text-xl font-semibold tracking-tight lowercase"
            aria-hidden
          >
            amdocs
          </span>
          <span className="hidden h-6 w-px bg-brand-pink-muted/60 sm:block" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-pink-muted">
              Project workspace
            </p>
            <h1
              className="text-lg font-semibold text-white sm:text-xl"
              data-testid="board-title"
            >
              {title}
            </h1>
          </div>
        </div>
        <span className="brand-gradient-bg hidden rounded-full px-3 py-1 text-xs font-medium text-white shadow-sm sm:inline">
          Kanban
        </span>
      </div>
    </header>
  );
}
