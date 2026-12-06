const DEFAULT_SITE_URL = 'http://localhost:3001'

/**
 * Возвращает публичный адрес зоны booking без завершающего слэша.
 */
export function getSiteUrl(): string {
  return (process.env.BOOKING_URL ?? DEFAULT_SITE_URL).replace(/\/$/, '')
}
