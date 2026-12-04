const DEFAULT_BOOKING_URL = 'http://localhost:3001'

/**
 * Возвращает базовый адрес зоны booking для ссылок на публичные доски.
 */
export function getBookingBaseUrl(): string {
  return (process.env.BOOKING_URL ?? DEFAULT_BOOKING_URL).replace(/\/$/, '')
}
