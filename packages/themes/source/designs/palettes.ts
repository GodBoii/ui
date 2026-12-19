import { makeTheme } from '../palette.ts'
import { calmMotion } from '../scales.ts'

import { corners, fonts, shadows } from './shared.ts'

/** Cold, muted blues and snow whites, as in the north. */
export const fjord = makeTheme(
  'fjord',
  {
    light: {
      background: '#eceff4',
      surface: '#ffffff',
      text: '#2e3440',
      primary: '#4c6a92',
      border: '#cfd6e2',
    },
    dark: {
      background: '#2e3440',
      surface: '#3b4252',
      text: '#eceff4',
      primary: '#88c0d0',
      border: '#4c566a',
      onPrimary: '#1d2430',
    },
  },
  {
    ...fonts(['Inter']),
    ...corners(['0.25rem', '0.375rem', '0.5rem', '0.625rem', '0.875rem', '1.25rem', '9999px']),
  },
)

/** A dark violet page with pink, green, and cyan, for people who live in an editor at night. */
export const nightshade = makeTheme(
  'nightshade',
  {
    light: {
      background: '#f8f8f2',
      surface: '#ffffff',
      text: '#282a36',
      primary: '#6b46c1',
      border: '#dcdcd0',
    },
    dark: {
      background: '#282a36',
      surface: '#343746',
      text: '#f8f8f2',
      primary: '#bd93f9',
      border: '#44475a',
      onPrimary: '#1c1d26',
    },
  },
  {
    ...fonts(['Inter'], undefined, ['Fira Code', 'monospace']),
    ...corners(['0.25rem', '0.375rem', '0.5rem', '0.625rem', '0.875rem', '1.25rem', '9999px']),
  },
)

/** Soft pastels on a muted mauve, gentle and a little sweet. */
export const pastel = makeTheme(
  'pastel',
  {
    light: {
      background: '#eff1f5',
      surface: '#ffffff',
      text: '#4c4f69',
      primary: '#8839ef',
      border: '#ccd0da',
    },
    dark: {
      background: '#1e1e2e',
      surface: '#313244',
      text: '#cdd6f4',
      primary: '#cba6f7',
      border: '#45475a',
      onPrimary: '#1e1e2e',
    },
  },
  {
    ...fonts(['Nunito'], undefined, ['JetBrains Mono', 'monospace']),
    ...corners(['0.375rem', '0.5rem', '0.75rem', '1rem', '1.25rem', '1.75rem', '9999px']),
    ...shadows(
      '0 1px 2px rgb(76 79 105 / 12%)',
      '0 6px 16px rgb(76 79 105 / 14%)',
      '0 16px 36px rgb(76 79 105 / 20%)',
    ),
  },
)

/** Cream and slate with a clear blue, tuned for reading in daylight. */
export const sunlit = makeTheme(
  'sunlit',
  {
    light: {
      background: '#fdf6e3',
      surface: '#fffbf0',
      text: '#3d4f55',
      primary: '#1f6fa8',
      border: '#e0d8bf',
    },
    dark: {
      background: '#002b36',
      surface: '#073642',
      text: '#a4b3b3',
      primary: '#4aa3e0',
      border: '#1c4b57',
      onPrimary: '#00212a',
    },
  },
  {
    ...fonts(['IBM Plex Sans'], undefined, ['IBM Plex Mono', 'monospace']),
    ...corners(['0.125rem', '0.25rem', '0.375rem', '0.5rem', '0.625rem', '0.875rem', '9999px']),
  },
)

/** Browns and cream with a serif for headings, and shadows that stay warm. */
export const coffee = makeTheme(
  'coffee',
  {
    light: {
      background: '#f5ede3',
      surface: '#fffaf3',
      text: '#3b2a20',
      primary: '#8a4b2a',
      border: '#dccbb8',
    },
    dark: {
      background: '#1f1611',
      surface: '#2a1e17',
      text: '#f1e4d6',
      primary: '#d9a066',
      border: '#4a3629',
      onPrimary: '#241407',
    },
  },
  {
    ...fonts(['Karla'], ['Fraunces', 'serif']),
    ...corners(['0.25rem', '0.375rem', '0.5rem', '0.75rem', '1rem', '1.5rem', '9999px']),
    ...shadows(
      '0 1px 2px rgb(59 42 32 / 14%)',
      '0 6px 16px rgb(59 42 32 / 18%)',
      '0 16px 36px rgb(59 42 32 / 26%)',
    ),
  },
)

/** Greens from moss and stone, organic corners, and movement that takes its time. */
export const moss = makeTheme(
  'moss',
  {
    light: {
      background: '#eef1e8',
      surface: '#fbfcf8',
      text: '#1f2a1c',
      primary: '#3f6b3a',
      border: '#cfd8c4',
    },
    dark: {
      background: '#121a12',
      surface: '#1a251a',
      text: '#e4ecdc',
      primary: '#8fcf88',
      border: '#2f402e',
      onPrimary: '#0b1a0a',
    },
  },
  {
    ...fonts(['Figtree'], ['Fraunces', 'serif']),
    ...corners(['0.375rem', '0.5rem', '0.75rem', '1rem', '1.25rem', '1.75rem', '9999px']),
    ...calmMotion,
  },
)
