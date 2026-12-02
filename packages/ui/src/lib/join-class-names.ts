/**
 * Склеивает CSS-классы в строку, пропуская пустые значения.
 */
export function joinClassNames(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}
