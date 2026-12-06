export function BoardSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12"
    >
      <p className="sr-only" role="status">
        Загрузка доски
      </p>

      <div className="overflow-hidden rounded-board bg-surface ring-1 ring-line">
        <div className="h-40 w-full animate-pulse bg-line" />
        <div className="space-y-4 p-6 sm:p-8">
          <div className="h-5 w-32 animate-pulse rounded bg-line" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-line" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-line" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-line" />
          <div className="flex items-center gap-3 pt-4">
            <div className="size-10 animate-pulse rounded-full bg-line" />
            <div className="h-4 w-40 animate-pulse rounded bg-line" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="h-80 animate-pulse rounded-card bg-surface ring-1 ring-line" />
        <div className="space-y-3">
          <div className="h-24 animate-pulse rounded-card bg-surface ring-1 ring-line" />
          <div className="h-24 animate-pulse rounded-card bg-surface ring-1 ring-line" />
          <div className="h-24 animate-pulse rounded-card bg-surface ring-1 ring-line" />
        </div>
      </div>
    </main>
  )
}
