export const buttonVariants = {
  primary: 'bg-accent text-accent-ink hover:bg-accent/90',
  secondary: 'bg-surface text-ink ring-1 ring-line hover:bg-canvas',
  ghost: 'text-ink hover:bg-canvas',
  danger: 'bg-danger text-danger-ink hover:bg-danger/90'
} as const

export const buttonSizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm'
} as const
