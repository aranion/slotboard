import type { Metadata } from 'next'
import { getSiteUrl } from '@/shared'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Slotboard',
  description: 'Доски со слотами времени для записи',
  openGraph: {
    title: 'Slotboard',
    description: 'Доски со слотами времени для записи',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Slotboard'
  }
}
