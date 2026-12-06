'use client'

import { Button } from '@slotboard/ui'

export default function BoardError({ error, reset }: ErrorProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-start justify-center gap-4 px-6 py-12">
      <p className="text-sm font-medium text-danger">Ошибка загрузки</p>
      <h1 className="text-3xl font-semibold text-ink">Не удалось открыть доску</h1>
      <p className="text-ink-muted">Проверьте соединение и попробуйте ещё раз.</p>
      {error.digest ? <p className="text-xs text-ink-muted">Код: {error.digest}</p> : null}
      <Button onClick={reset}>Повторить</Button>
    </main>
  )
}

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}
