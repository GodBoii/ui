import { makeTheme } from '../palette.ts'
import { heights, snappyMotion } from '../scales.ts'

import { corners, fonts, lines, shadows } from './shared.ts'

/** Translucent panels over a soft gradient: menus and dialogs blur what is behind them. */
export const glass = makeTheme(
  'glass',
  {
    light: {
      background: '#eef2fb',
      surface: '#ffffff',
      text: '#1a2140',
      primary: '#4c5fd5',
      border: '#cdd5ee',
    },
    dark: {
      background: '#0d1020',
      surface: '#151a33',
      text: '#e8ecff',
      primary: '#8fa2ff',
      border: '#2b3358',
    },
  },
  {
    ...fonts(['DM Sans'], ['DM Sans']),
    ...corners(['0.375rem', '0.5rem', '0.75rem', '0.875rem', '1.25rem', '1.75rem', '9999px'], {
      surface: '1.25rem',
    }),
    ...shadows(
      '0 1px 2px rgb(40 50 110 / 10%)',
      '0 8px 24px rgb(40 50 110 / 14%)',
      '0 20px 48px rgb(40 50 110 / 20%)',
    ),
    '--m4x-blur-floating': '18px',
  },
  {
    light: {
      '--m4x-color-surface': 'rgb(255 255 255 / 62%)',
      '--m4x-color-surface-raised': 'rgb(255 255 255 / 70%)',
      '--m4x-color-surface-floating': 'rgb(255 255 255 / 66%)',
      '--m4x-image-background':
        'radial-gradient(60rem 40rem at 8% -10%, #c9d8ff 0%, transparent 60%), radial-gradient(50rem 36rem at 100% 0%, #ffd9f2 0%, transparent 55%)',
    },
    dark: {
      '--m4x-color-surface': 'rgb(24 28 56 / 62%)',
      '--m4x-color-surface-raised': 'rgb(30 35 66 / 70%)',
      '--m4x-color-surface-floating': 'rgb(28 33 62 / 66%)',
      '--m4x-image-background':
        'radial-gradient(60rem 40rem at 8% -10%, #29307a 0%, transparent 60%), radial-gradient(50rem 36rem at 100% 0%, #5a1f63 0%, transparent 55%)',
    },
  },
)

/** Quiet layers, a plain blue, and corners that are barely rounded. */
export const mica = makeTheme(
  'mica',
  {
    light: {
      background: '#f3f3f3',
      surface: '#ffffff',
      text: '#1b1b1b',
      primary: '#0f6cbd',
      border: '#d6d6d6',
    },
    dark: {
      background: '#202020',
      surface: '#2b2b2b',
      text: '#ffffff',
      primary: '#479ef5',
      border: '#454545',
    },
  },
  {
    ...fonts(['Inter']),
    ...corners(['0.125rem', '0.25rem', '0.25rem', '0.25rem', '0.5rem', '0.75rem', '9999px'], {
      overlay: '0.5rem',
    }),
    ...shadows(
      '0 1px 2px rgb(0 0 0 / 14%), 0 0 2px rgb(0 0 0 / 12%)',
      '0 4px 8px rgb(0 0 0 / 14%), 0 0 2px rgb(0 0 0 / 12%)',
      '0 8px 16px rgb(0 0 0 / 14%), 0 0 2px rgb(0 0 0 / 12%)',
    ),
    ...heights(['1.75rem', '2rem', '2.5rem']),
    '--m4x-blur-floating': '12px',
  },
  {
    light: { '--m4x-color-surface-floating': 'rgb(255 255 255 / 86%)' },
    dark: { '--m4x-color-surface-floating': 'rgb(43 43 43 / 86%)' },
  },
)

/** Square corners, thin lines, and a blue that means one thing, for dense enterprise screens. */
export const graphite = makeTheme(
  'graphite',
  {
    light: {
      background: '#f4f4f4',
      surface: '#ffffff',
      text: '#161616',
      primary: '#0f62fe',
      border: '#c6c6c6',
    },
    dark: {
      background: '#161616',
      surface: '#262626',
      text: '#f4f4f4',
      primary: '#78a9ff',
      border: '#525252',
    },
  },
  {
    ...fonts(['IBM Plex Sans'], undefined, ['IBM Plex Mono', 'monospace']),
    ...corners(['0', '0', '0', '0', '0', '0', '0']),
    ...shadows('none', '0 2px 6px rgb(0 0 0 / 22%)', '0 2px 6px rgb(0 0 0 / 28%)'),
    ...heights(['1.5rem', '2rem', '2.5rem']),
    ...lines('1px', '1px', '2px'),
    '--m4x-icon-stroke': '1.5',
    ...snappyMotion,
  },
)

/** Soft corners, a calm green, and a lot of air, as in a store's back office. */
export const market = makeTheme(
  'market',
  {
    light: {
      background: '#f1f2f4',
      surface: '#ffffff',
      text: '#202223',
      primary: '#008060',
      border: '#d2d5d8',
    },
    dark: {
      background: '#1a1c1d',
      surface: '#242729',
      text: '#e3e5e7',
      primary: '#4ab58a',
      border: '#3d4043',
    },
  },
  {
    ...fonts(['Inter']),
    ...corners(['0.25rem', '0.375rem', '0.5rem', '0.5rem', '0.75rem', '1rem', '9999px'], {
      surface: '0.75rem',
    }),
    ...shadows(
      '0 1px 0 rgb(26 26 26 / 10%)',
      '0 3px 1px -1px rgb(26 26 26 / 7%), 0 0 0 1px rgb(26 26 26 / 6%)',
      '0 8px 16px -4px rgb(26 26 26 / 22%)',
    ),
    ...heights(['1.75rem', '2.25rem', '2.75rem']),
  },
)

/** Big text, thick lines, and a focus ring nobody can miss, for public services. */
export const civic = makeTheme(
  'civic',
  {
    light: {
      background: '#ffffff',
      surface: '#ffffff',
      text: '#0b0c0c',
      primary: '#1d70b8',
      border: '#505a5f',
      focus: '#0b0c0c',
    },
    dark: {
      background: '#0b0c0c',
      surface: '#1a1c1c',
      text: '#ffffff',
      primary: '#5694ca',
      border: '#b1b4b6',
      focus: '#ffdd00',
    },
  },
  {
    ...fonts(['Atkinson Hyperlegible']),
    ...corners(['0', '0', '0', '0', '0', '0', '0']),
    ...shadows('none', '0 2px 0 rgb(11 12 12 / 60%)', '0 4px 0 rgb(11 12 12 / 60%)'),
    ...heights(['2.5rem', '3rem', '3.5rem']),
    ...lines('2px', '1px', '3px'),
    '--m4x-font-size-control': '1.125rem',
    '--m4x-font-size-sm': '1rem',
    '--m4x-item-height': '3rem',
    '--m4x-focus-offset': '0px',
    '--m4x-focus-ring-width': '3px',
  },
)

/** A grid, black type, and a single red, with no ornament. */
export const swiss = makeTheme(
  'swiss',
  {
    light: {
      background: '#ffffff',
      surface: '#ffffff',
      text: '#000000',
      primary: '#d6000f',
      border: '#000000',
    },
    dark: {
      background: '#000000',
      surface: '#0a0a0a',
      text: '#ffffff',
      primary: '#ff4b55',
      border: '#ffffff',
    },
  },
  {
    ...fonts(['Archivo'], ['Archivo']),
    ...corners(['0', '0', '0', '0', '0', '0', '0']),
    ...shadows('none', 'none', 'none'),
    ...lines('2px', '1px', '3px'),
    '--m4x-letter-spacing-display': '-0.04em',
    '--m4x-font-weight-semibold': '700',
    '--m4x-icon-stroke': '2.5',
  },
)
