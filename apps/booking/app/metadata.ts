import type { Metadata } from 'next'
import { getSiteUrl } from '@/shared'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Slotboard — запись',
  description: 'Публичная доска Slotboard: выберите день и слот.',
  openGraph: {
    title: 'Slotboard — запись',
    description: 'Публичная доска Slotboard: выберите день и слот.',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Slotboard'
  }
}
