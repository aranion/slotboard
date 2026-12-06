import type { ReactNode } from 'react'
import './globals.css'

export { metadata } from './metadata'

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru">
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  )
}
