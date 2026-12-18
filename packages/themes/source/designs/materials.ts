import { makeTheme } from '../palette.ts'
import { calmMotion, snappyMotion } from '../scales.ts'

import { corners, fonts, lines, shadows } from './shared.ts'

/** Green phosphor on black and a monospaced face, for tools that live in a terminal. */
export const phosphor = makeTheme(
  'phosphor',
  {
    light: {
      background: '#f2f0e6',
      surface: '#faf8ef',
      text: '#13261a',
      primary: '#1a7f37',
      border: '#bdc4b2',
    },
    dark: {
      background: '#050805',
      surface: '#0b120b',
      text: '#b6ffb0',
      primary: '#39ff6a',
      border: '#1f3a1f',
      onPrimary: '#021004',
    },
  },
  {
    ...fonts(
      ['IBM Plex Mono', 'monospace'],
      ['VT323', 'monospace'],
      ['IBM Plex Mono', 'monospace'],
    ),
    ...corners(['0', '0', '0', '0', '0', '0', '0']),
    ...shadows(
      'none',
      '0 0 10px color-mix(in srgb, var(--m4x-color-primary) 22%, transparent)',
      '0 0 22px color-mix(in srgb, var(--m4x-color-primary) 28%, transparent)',
    ),
    ...lines('1px', '1px', '2px'),
    '--m4x-letter-spacing-display': '0.02em',
    ...snappyMotion,
  },
)

/** Cyanotype blue, fine white lines, and a drafting grid under the page. */
export const blueprint = makeTheme(
  'blueprint',
  {
    light: {
      background: '#f2f7fc',
      surface: '#ffffff',
      text: '#0b2a4a',
      primary: '#1558b0',
      border: '#9ec1e6',
    },
    dark: {
      background: '#0c2a52',
      surface: '#103566',
      text: '#eaf4ff',
      primary: '#8fc4ff',
      border: '#3d669c',
      onPrimary: '#06223f',
    },
  },
  {
    ...fonts(['IBM Plex Sans'], ['IBM Plex Mono', 'monospace'], ['IBM Plex Mono', 'monospace']),
    ...corners(['0', '0.125rem', '0.125rem', '0.25rem', '0.25rem', '0.375rem', '9999px']),
    ...shadows('none', 'none', '0 0 0 1px var(--m4x-color-border-strong)'),
    ...lines('1px', '1px', '2px'),
    '--m4x-icon-stroke': '1.5',
  },
  {
    light: {
      '--m4x-image-background':
        'repeating-linear-gradient(0deg, rgb(21 88 176 / 9%) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgb(21 88 176 / 9%) 0 1px, transparent 1px 24px)',
    },
    dark: {
      '--m4x-image-background':
        'repeating-linear-gradient(0deg, rgb(255 255 255 / 8%) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgb(255 255 255 / 8%) 0 1px, transparent 1px 24px)',
    },
  },
)

/** Warm paper, black ink, a serif for text, and rules instead of shadows. */
export const newsprint = makeTheme(
  'newsprint',
  {
    light: {
      background: '#f2eee3',
      surface: '#faf7ef',
      text: '#1c1a17',
      primary: '#1c1a17',
      border: '#b9b19f',
      onPrimary: '#f2eee3',
    },
    dark: {
      background: '#1d1b17',
      surface: '#26231e',
      text: '#ece6d6',
      primary: '#ece6d6',
      border: '#4d483d',
      onPrimary: '#1d1b17',
    },
  },
  {
    ...fonts(
      ['Source Serif 4', 'serif'],
      ['Playfair Display', 'serif'],
      ['IBM Plex Mono', 'monospace'],
    ),
    ...corners(['0', '0.125rem', '0.125rem', '0.125rem', '0.25rem', '0.25rem', '9999px']),
    ...shadows('none', 'none', '0 2px 0 var(--m4x-color-border-strong)'),
    ...lines('1px', '1px', '2px'),
    '--m4x-letter-spacing-display': '-0.01em',
    ...calmMotion,
  },
)

/** Cream pages with blue ink, ruled lines behind the text, and a handwritten title. */
export const notebook = makeTheme(
  'notebook',
  {
    light: {
      background: '#fbf7ea',
      surface: '#fffdf5',
      text: '#232842',
      primary: '#2b4cb3',
      border: '#d9d2b8',
    },
    dark: {
      background: '#1f2335',
      surface: '#282d44',
      text: '#e6e9f5',
      primary: '#8fa8ff',
      border: '#3d4468',
      onPrimary: '#0d1330',
    },
  },
  {
    ...fonts(['Karla'], ['Caveat', 'cursive']),
    ...corners(['0.125rem', '0.25rem', '0.25rem', '0.375rem', '0.5rem', '0.75rem', '9999px']),
    ...shadows(
      '0 1px 0 rgb(35 40 66 / 14%)',
      '0 2px 0 rgb(35 40 66 / 14%), 0 6px 12px rgb(35 40 66 / 10%)',
      '0 3px 0 rgb(35 40 66 / 16%), 0 14px 28px rgb(35 40 66 / 14%)',
    ),
    '--m4x-letter-spacing-display': '0',
    ...calmMotion,
  },
  {
    light: {
      '--m4x-image-background':
        'repeating-linear-gradient(180deg, transparent 0 27px, rgb(43 76 179 / 14%) 27px 28px)',
    },
    dark: {
      '--m4x-image-background':
        'repeating-linear-gradient(180deg, transparent 0 27px, rgb(255 255 255 / 8%) 27px 28px)',
    },
  },
)
