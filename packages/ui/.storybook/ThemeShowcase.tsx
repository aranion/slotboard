export function ThemeShowcase() {
  return (
    <div className="min-h-screen space-y-8 bg-canvas p-8 text-ink">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Токены темы</h1>
        <p className="text-sm text-ink-muted">
          Семантические цвета и радиусы. Тема переключается в тулбаре.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-ink-muted">Акцент</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="rounded-control bg-accent px-4 py-2 text-sm font-medium text-accent-ink"
          >
            Записаться
          </button>
          <span className="rounded-control bg-surface px-4 py-2 text-sm ring-1 ring-line">
            surface + line
          </span>
          <span className="rounded-control bg-accent/10 px-4 py-2 text-sm text-accent">
            accent / 10
          </span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-ink-muted">Статусы ёмкости</h2>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-control bg-success/10 px-3 py-1 text-sm text-success">
            свободно
          </span>
          <span className="rounded-control bg-warning/10 px-3 py-1 text-sm text-warning">
            мало мест
          </span>
          <span className="rounded-control bg-danger/10 px-3 py-1 text-sm text-danger">полно</span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-ink-muted">Поверхность и радиусы</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-card bg-surface p-5 ring-1 ring-line">
            <p className="text-sm font-medium">rounded-card</p>
            <p className="text-sm text-ink-muted">Карточка слота, список, панель дня.</p>
          </div>
          <div className="rounded-board bg-surface p-5 ring-1 ring-line">
            <p className="text-sm font-medium">rounded-board</p>
            <p className="text-sm text-ink-muted">Шапка доски и крупные блоки.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
