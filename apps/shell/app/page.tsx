import { ROLE_VALUES } from '@slotboard/contracts'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-semibold text-slate-900">Slotboard</h1>
      <p className="mt-2 text-slate-600">Доски со слотами времени. Каркас shell готов.</p>
      <ul className="mt-6 flex gap-2">
        {ROLE_VALUES.map((role) => (
          <li key={role} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-slate-200">
            {role}
          </li>
        ))}
      </ul>
    </main>
  )
}
