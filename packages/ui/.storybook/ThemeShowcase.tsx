export function ThemeShowcase() {
  return (
    <div className="space-y-6 bg-slate-50 p-8 text-slate-900">
      <div>
        <h1 className="text-2xl font-semibold">Токены темы</h1>
        <p className="text-sm text-slate-600">
          Проверка Tailwind 4: утилиты и переменные из @slotboard/config.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <span className="rounded-board bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
          rounded-board
        </span>
        <span className="rounded-board bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
          font-sans
        </span>
        <span className="rounded-board bg-slate-900 px-4 py-2 text-sm text-slate-50">
          accent surface
        </span>
      </div>
    </div>
  )
}
