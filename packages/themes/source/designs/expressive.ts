import { makeTheme } from '../palette.ts'
import { heights, snappyMotion } from '../scales.ts'

import { corners, fonts, lines, shadows } from './shared.ts'

/** Thick black lines, flat colors, and shadows with no blur, like a sticker sheet. */
export const brutal = makeTheme(
  'brutal',
  {
    light: {
      background: '#fff4e0',
      surface: '#ffffff',
      text: '#0a0a0a',
      primary: '#ff6b6b',
      border: '#000000',
      onPrimary: '#000000',
    },
    dark: {
      background: '#1b1b1b',
      surface: '#2a2a2a',
      text: '#ffffff',
      primary: '#ffd60a',
      border: '#ffffff',
      onPrimary: '#000000',
    },
  },
  {
    ...fonts(['Space Grotesk'], ['Archivo Black']),
    ...corners(['0.125rem', '0.25rem', '0.375rem', '0.5rem', '0.5rem', '0.75rem', '9999px']),
    ...shadows(
      '2px 2px 0 var(--m4x-color-text)',
      '4px 4px 0 var(--m4x-color-text)',
      '6px 6px 0 var(--m4x-color-text)',
    ),
    ...lines('3px', '2px', '3px'),
    '--m4x-icon-stroke': '2.5',
    '--m4x-font-weight-semibold': '700',
    ...snappyMotion,
  },
)

/** Puffy, rounded, and pastel, with surfaces that look pressed out of soft material. */
export const clay = makeTheme(
  'clay',
  {
    light: {
      background: '#f3eefc',
      surface: '#ffffff',
      text: '#2b2540',
      primary: '#7c5cff',
      border: '#ddd3f5',
    },
    dark: {
      background: '#1e1a2e',
      surface: '#2a2540',
      text: '#f1edff',
      primary: '#b6a1ff',
      border: '#3d3560',
    },
  },
  {
    ...fonts(['Nunito'], ['Fredoka']),
    ...corners(['0.5rem', '0.75rem', '1rem', '1.25rem', '1.75rem', '2.5rem', '9999px'], {
      field: '1rem',
      surface: '1.75rem',
    }),
    ...shadows(
      'inset 0 -2px 0 rgb(0 0 0 / 7%), 0 2px 6px rgb(70 50 140 / 14%)',
      'inset 0 -3px 0 rgb(0 0 0 / 7%), 0 8px 18px rgb(70 50 140 / 18%)',
      'inset 0 -4px 0 rgb(0 0 0 / 7%), 0 18px 36px rgb(70 50 140 / 24%)',
    ),
    ...heights(['2rem', '2.75rem', '3.25rem']),
    '--m4x-font-weight-semibold': '700',
  },
)

/** A near-black page, hot magenta, and edges that glow. */
export const neon = makeTheme(
  'neon',
  {
    light: {
      background: '#f6f0ff',
      surface: '#ffffff',
      text: '#1a0b2e',
      primary: '#b01fc4',
      border: '#d9c8f2',
    },
    dark: {
      background: '#0a0612',
      surface: '#140b24',
      text: '#f4e9ff',
      primary: '#ff3df5',
      border: '#3b1f6e',
      onPrimary: '#000000',
    },
  },
  {
    ...fonts(['Chakra Petch'], ['Orbitron'], ['Share Tech Mono', 'monospace']),
    ...corners(['0.125rem', '0.25rem', '0.375rem', '0.5rem', '0.625rem', '0.875rem', '9999px']),
    ...shadows(
      '0 0 6px color-mix(in srgb, var(--m4x-color-primary) 45%, transparent)',
      '0 0 14px color-mix(in srgb, var(--m4x-color-primary) 45%, transparent)',
      '0 0 28px color-mix(in srgb, var(--m4x-color-primary) 50%, transparent)',
    ),
    '--m4x-blur-floating': '10px',
    '--m4x-letter-spacing-display': '0.02em',
    ...snappyMotion,
  },
)

/** Pink, violet, and cyan in one gradient, and wide type, from a 90s mall. */
export const vapor = makeTheme(
  'vapor',
  {
    light: {
      background: '#fdf1ff',
      surface: '#ffffff',
      text: '#2a1b4d',
      primary: '#e84fc6',
      border: '#e6cdf2',
      onPrimary: '#1a0b3d',
    },
    dark: {
      background: '#1b0f3a',
      surface: '#26164d',
      text: '#f6e9ff',
      primary: '#ff7be5',
      border: '#4a2f86',
      onPrimary: '#1a0b3d',
    },
  },
  {
    ...fonts(['Sora'], ['Unbounded']),
    ...corners(['0.375rem', '0.5rem', '0.75rem', '1rem', '1.25rem', '1.75rem', '9999px']),
    ...shadows(
      '0 1px 2px rgb(120 60 200 / 16%)',
      '0 8px 20px rgb(120 60 200 / 22%)',
      '0 18px 40px rgb(120 60 200 / 30%)',
    ),
    '--m4x-letter-spacing-display': '-0.02em',
  },
  {
    light: {
      '--m4x-image-primary': 'linear-gradient(135deg, #ff6ad5, #b18bff 55%, #55d6ff)',
      '--m4x-image-background': 'linear-gradient(180deg, #ffe6fb 0%, #e3f4ff 100%)',
    },
    dark: {
      '--m4x-image-primary': 'linear-gradient(135deg, #ff6ad5, #b18bff 55%, #55d6ff)',
      '--m4x-image-background': 'linear-gradient(180deg, #2a1259 0%, #0e1f4a 100%)',
    },
  },
)

/** Brushed steel and a glossy blue, with a bright edge on every raised thing. */
export const chrome = makeTheme(
  'chrome',
  {
    light: {
      background: '#e6e9ef',
      surface: '#f7f8fa',
      text: '#14181f',
      primary: '#2a5bd7',
      border: '#b8bfcb',
      onPrimary: '#ffffff',
    },
    dark: {
      background: '#14171c',
      surface: '#1f242c',
      text: '#e9edf3',
      primary: '#78a2ff',
      border: '#3b4350',
      onPrimary: '#06122e',
    },
  },
  {
    ...fonts(['Inter']),
    ...corners(['0.25rem', '0.375rem', '0.5rem', '0.625rem', '0.875rem', '1.25rem', '9999px']),
    ...shadows(
      'inset 0 1px 0 rgb(255 255 255 / 70%), 0 1px 2px rgb(10 20 40 / 25%)',
      'inset 0 1px 0 rgb(255 255 255 / 60%), 0 4px 10px rgb(10 20 40 / 25%)',
      'inset 0 1px 0 rgb(255 255 255 / 50%), 0 12px 28px rgb(10 20 40 / 32%)',
    ),
  },
  {
    light: {
      '--m4x-image-primary': 'linear-gradient(180deg, #5f8cf0 0%, #2a5bd7 55%, #1d44a8 100%)',
      '--m4x-image-background': 'linear-gradient(180deg, #f3f5f9 0%, #dfe3ea 100%)',
    },
    dark: {
      '--m4x-image-primary': 'linear-gradient(180deg, #9db9ff 0%, #78a2ff 55%, #5584ea 100%)',
      '--m4x-image-background': 'linear-gradient(180deg, #1b2028 0%, #10131a 100%)',
    },
  },
)

/** Loud colors, thick lines, and stripes across the page, straight from 1985. */
export const memphis = makeTheme(
  'memphis',
  {
    light: {
      background: '#fff8e6',
      surface: '#ffffff',
      text: '#1a1a2e',
      primary: '#ff5d8f',
      border: '#1a1a2e',
      onPrimary: '#1a1a2e',
      secondary: '#ffe14d',
    },
    dark: {
      background: '#151530',
      surface: '#1e1e44',
      text: '#ffffff',
      primary: '#ff7aa8',
      border: '#ffe14d',
      onPrimary: '#151530',
      secondary: '#2d2d66',
    },
  },
  {
    ...fonts(['Bricolage Grotesque'], ['Bungee']),
    ...corners(['0.25rem', '0.5rem', '0.75rem', '1rem', '1.25rem', '1.5rem', '9999px']),
    ...shadows(
      '2px 2px 0 var(--m4x-color-border)',
      '4px 4px 0 var(--m4x-color-border)',
      '6px 6px 0 var(--m4x-color-border)',
    ),
    ...lines('2px', '2px', '3px'),
    '--m4x-icon-stroke': '2.5',
  },
  {
    light: {
      '--m4x-image-background':
        'repeating-linear-gradient(135deg, rgb(255 93 143 / 12%) 0 14px, transparent 14px 28px)',
    },
    dark: {
      '--m4x-image-background':
        'repeating-linear-gradient(135deg, rgb(255 225 77 / 8%) 0 14px, transparent 14px 28px)',
    },
  },
)

/** Primary red, yellow, and black on warm paper, with only straight lines and circles. */
export const bauhaus = makeTheme(
  'bauhaus',
  {
    light: {
      background: '#f4f1ea',
      surface: '#fffdf7',
      text: '#111111',
      primary: '#d62828',
      border: '#111111',
      secondary: '#f7d046',
    },
    dark: {
      background: '#111111',
      surface: '#1c1c1c',
      text: '#f4f1ea',
      primary: '#ff5a4f',
      border: '#f4f1ea',
      secondary: '#4a3f10',
    },
  },
  {
    ...fonts(['Josefin Sans']),
    ...corners(['0', '0', '0', '0', '0', '0', '9999px']),
    ...shadows('none', 'none', 'none'),
    ...lines('2px', '1px', '3px'),
    '--m4x-font-weight-semibold': '700',
  },
)

/** Four greens and a pixel face, like a handheld from the 90s. */
export const pocket = makeTheme(
  'pocket',
  {
    light: {
      background: '#9bbc0f',
      surface: '#a7c41f',
      text: '#0f380f',
      primary: '#306230',
      border: '#306230',
      onPrimary: '#cadc7a',
    },
    dark: {
      background: '#0f380f',
      surface: '#173f17',
      text: '#9bbc0f',
      primary: '#8bac0f',
      border: '#306230',
      onPrimary: '#0f380f',
    },
  },
  {
    ...fonts(['Pixelify Sans'], ['Press Start 2P'], ['VT323', 'monospace']),
    ...corners(['0', '0', '0', '0', '0', '0', '0']),
    ...shadows('none', 'none', 'none'),
    ...lines('2px', '2px', '3px'),
    '--m4x-icon-stroke': '3',
    '--m4x-letter-spacing-display': '0',
    ...snappyMotion,
  },
)
