import { ROLE_VALUES } from '@slotboard/contracts'

export function HomePage() {
  return (
    <main className="min-h-screen bg-canvas p-8">
      <h1 className="text-3xl font-semibold text-ink">Slotboard</h1>
      <p className="mt-2 text-ink-muted">Доски со слотами времени.</p>
      <ul className="mt-6 flex gap-2">
        {ROLE_VALUES.map((role) => (
          <li
            key={role}
            className="rounded-full bg-surface px-3 py-1 text-sm text-ink ring-1 ring-line"
          >
            {role}
          </li>
        ))}
      </ul>
    </main>
  )
}
