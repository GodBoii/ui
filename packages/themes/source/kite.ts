import { corners, fonts, shadows } from './designs/shared.ts'
import { makeTheme } from './palette.ts'
import { heights, snappyMotion } from './scales.ts'
import type { Theme } from './theme.ts'

/** Ocean aqua, cool lilac, and springy rounded shapes with a light geometric face. */
export const kite: Theme = makeTheme(
  'kite',
  {
    light: {
      background: '#f4f9ff',
      surface: '#ffffff',
      text: '#132330',
      primary: '#00778a',
      onPrimary: '#ffffff',
      secondary: '#e8ecff',
      border: '#d6e4ee',
    },
    dark: {
      background: '#0a141d',
      surface: '#111f2b',
      text: '#eef6ff',
      primary: '#7ad9ea',
      onPrimary: '#05242a',
      secondary: '#1d3145',
      border: '#294256',
    },
  },
  {
    ...fonts(['Outfit'], undefined, ['JetBrains Mono', 'monospace']),
    ...corners(['0.5rem', '0.75rem', '1rem', '1.25rem', '1.5rem', '2rem', '9999px'], {
      action: 'var(--m4x-radius-full)',
      field: '0.875rem',
      overlay: '2rem',
      surface: '1.5rem',
    }),
    ...shadows(
      '0 1px 2px var(--m4x-color-shadow)',
      '0 6px 18px var(--m4x-color-shadow-strong)',
      '0 18px 42px var(--m4x-color-shadow-strong)',
    ),
    ...heights(['2rem', '2.5rem', '3rem']),
    '--m4x-font-size-control': '1rem',
    '--m4x-font-size-sm': '0.9375rem',
    '--m4x-font-weight-semibold': '600',
    '--m4x-font-size-display': 'clamp(2.6rem, 8vw, 7.5rem)',
    '--m4x-line-height-display': '0.98',
    '--m4x-letter-spacing-display': '-0.03em',
    '--m4x-blur-floating': '14px',
    ...snappyMotion,
  },
  {
    light: {
      '--m4x-color-surface': '#fbfdff',
      '--m4x-color-surface-raised': '#ffffff',
      '--m4x-color-surface-floating': '#f8fcff',
      '--m4x-color-shadow': 'rgb(14 53 74 / 6%)',
      '--m4x-color-shadow-strong': 'rgb(14 53 74 / 12%)',
      '--m4x-image-primary': 'linear-gradient(180deg, #008095 0%, #00778a 55%, #006273 100%)',
      '--m4x-image-background':
        'radial-gradient(70rem 48rem at 8% -12%, #d4f1f7 0%, transparent 58%), radial-gradient(48rem 40rem at 100% 0%, #e3e1ff 0%, transparent 55%)',
    },
    dark: {
      '--m4x-color-surface': '#111f2b',
      '--m4x-color-surface-raised': '#152634',
      '--m4x-color-surface-floating': '#1a2d3d',
      '--m4x-color-shadow': 'rgb(0 0 0 / 20%)',
      '--m4x-color-shadow-strong': 'rgb(0 0 0 / 40%)',
      '--m4x-image-primary': 'linear-gradient(180deg, #8be3f1 0%, #7ad9ea 55%, #61c3d8 100%)',
      '--m4x-image-background':
        'radial-gradient(70rem 48rem at 8% -12%, #123547 0%, transparent 58%), radial-gradient(48rem 40rem at 100% 0%, #2a2450 0%, transparent 55%)',
    },
  },
)
