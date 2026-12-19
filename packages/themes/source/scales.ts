/** The scales a theme sets, as the variables they are made of. */
export interface Tokens {
  [token: string]: string
}

export function scale(prefix: string, names: readonly string[], values: readonly string[]): Tokens {
  return Object.fromEntries(
    names.map((name, index) => [`--m4x-${prefix}-${name}`, values[index] ?? '0']),
  )
}

export const radii = (values: readonly string[]): Tokens => ({
  ...scale(
    'radius',
    ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
    // Keep a length unit so calc() and max() over radius tokens stay valid CSS.
    values.map((value) => (value === '0' ? '0px' : value)),
  ),
  '--m4x-radius-field': 'var(--m4x-radius-lg)',
  '--m4x-radius-action': 'var(--m4x-radius-field)',
  '--m4x-radius-surface': 'var(--m4x-radius-xl)',
  '--m4x-radius-overlay': 'var(--m4x-radius-2xl)',
})
export const heights = (values: readonly string[]): Tokens =>
  scale('control-size', ['small', 'medium', 'large'], values)
export const durations = (values: readonly string[]): Tokens =>
  scale(
    'duration',
    [
      'fast',
      'base',
      'medium',
      'slow',
      'enter',
      'exit',
      'loop-quick',
      'loop-steady',
      'loop-slow',
      'loop-ambient',
    ],
    values,
  )

/** Slow and soft movement, for reading. */
export const calmMotion = durations([
  '200ms',
  '260ms',
  '320ms',
  '1200ms',
  '560ms',
  '380ms',
  '1200ms',
  '3000ms',
  '6000ms',
  '8400ms',
])

/** Quick and direct movement, for tools. */
export const snappyMotion = durations([
  '70ms',
  '90ms',
  '120ms',
  '500ms',
  '200ms',
  '140ms',
  '700ms',
  '1500ms',
  '3000ms',
  '4000ms',
])
