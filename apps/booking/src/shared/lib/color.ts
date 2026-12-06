const LIGHT_INK = '#ffffff'
const DARK_INK = '#090d16'

/**
 * Возвращает белый или тёмный цвет, контрастный к указанному фону.
 */
export function getContrastInk(backgroundHex: string): string {
  const background = relativeLuminance(backgroundHex)

  if (Number.isNaN(background)) return LIGHT_INK

  const contrastWithWhite = 1.05 / (background + 0.05)
  const contrastWithDark = (background + 0.05) / (relativeLuminance(DARK_INK) + 0.05)

  return contrastWithWhite >= contrastWithDark ? LIGHT_INK : DARK_INK
}

/**
 * Считает относительную яркость цвета по WCAG.
 */
function relativeLuminance(hex: string): number {
  const channels = hex.match(/[0-9a-f]{2}/gi)

  if (channels?.length !== 3) return Number.NaN

  const [red, green, blue] = channels.map((channel) => {
    const value = Number.parseInt(channel, 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })

  if (red === undefined || green === undefined || blue === undefined) return Number.NaN

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}
