import styles from './calendar-grid.module.css'

export const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'] as const

export const offsetClasses = [
  undefined,
  styles.offset1,
  styles.offset2,
  styles.offset3,
  styles.offset4,
  styles.offset5,
  styles.offset6
] as const
