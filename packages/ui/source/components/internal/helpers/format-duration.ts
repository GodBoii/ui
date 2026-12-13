/**
 * Writes a length of time in the language, with its units: `4.2s` or `4.2 seconds`, and
 * `1m 5s` from one minute on.
 */
export function formatDuration(
  seconds: number,
  locale: string | undefined,
  display: 'long' | 'narrow' = 'narrow',
): string {
  const total = Math.max(0, seconds)
  const write = (value: number, unit: 'minute' | 'second'): string =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
      style: 'unit',
      unit,
      unitDisplay: display,
    }).format(value)

  if (total < 60) {
    return write(total, 'second')
  }

  const minutes = Math.floor(total / 60)
  const rest = Math.round(total - minutes * 60)

  return rest === 0
    ? write(minutes, 'minute')
    : `${write(minutes, 'minute')} ${write(rest, 'second')}`
}
