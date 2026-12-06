const DEFAULT_SITE_URL = 'http://localhost:3000'

/**
 * Возвращает публичный адрес зоны shell без завершающего слэша.
 */
export function getSiteUrl(): string {
  return (process.env.SHELL_URL ?? DEFAULT_SITE_URL).replace(/\/$/, '')
}
