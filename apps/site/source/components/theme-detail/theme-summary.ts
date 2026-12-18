import type { Mode, Theme } from '@dotm4x/ui-themes/theme'

/** What dotm4x/ui itself holds, for what a theme leaves unsaid. */
const defaults = {
  family: "'Geist Variable', system-ui, sans-serif",
  mono: "'Geist Mono Variable', ui-monospace, monospace",
  radius: '0.625rem',
  control: '2.25rem',
  duration: '160ms',
  border: '1px',
  focus: '2px',
  stroke: '2',
  colors: {
    light: {
      Background: '#fafafa',
      Surface: '#ffffff',
      Text: '#262626',
      Primary: '#262626',
      Secondary: '#f5f5f5',
    },
    dark: {
      Background: '#111111',
      Surface: '#141414',
      Text: '#f5f5f5',
      Primary: '#f5f5f5',
      Secondary: '#202020',
    },
  },
} as const

const roles: readonly (readonly [string, string])[] = [
  ['Background', '--m4x-color-background'],
  ['Surface', '--m4x-color-surface'],
  ['Text', '--m4x-color-text'],
  ['Primary', '--m4x-color-primary'],
  ['Secondary', '--m4x-color-secondary'],
]

export interface Face {
  label: string
  name: string
  stack: string
}

export interface ThemeSummary {
  faces: readonly Face[]
  colors: readonly { label: string; value: string }[]
  corners: { name: string; detail: string }
  density: { name: string; detail: string }
  motion: { name: string; detail: string }
  depth: { name: string; detail: string }
  lines: { name: string; detail: string }
  icons: { name: string; detail: string }
  pictures: readonly string[]
  /** A few words for how it feels, from the choices above. */
  character: readonly string[]
}

/** The name of the first family of a font stack, without quotes. */
export function familyName(stack: string): string {
  const first = stack.split(',')[0]?.trim() ?? stack

  return first.replaceAll(/^['"]|['"]$/g, '').replace(' Variable', '')
}

/** A length in pixels, or `NaN` when it is not a plain `rem`, `px`, or unitless value. */
export function pixelsOf(value: string): number {
  const number = Number.parseFloat(value)

  if (/^[\d.]+$/.test(value.trim())) {
    return number
  }

  if (value.trim().endsWith('rem')) {
    return number * 16
  }

  return value.trim().endsWith('px') ? number : Number.NaN
}

function cornerName(pixels: number): string {
  if (pixels === 0) {
    return 'Square'
  }

  if (pixels <= 6) {
    return 'Slightly rounded'
  }

  return pixels <= 12 ? 'Rounded' : 'Very round'
}

function cornersOf(theme: Theme): ThemeSummary['corners'] {
  const field = theme.shared['--m4x-radius-lg'] ?? defaults.radius
  const pill = (theme.shared['--m4x-radius-action'] ?? '').includes('full')

  return { name: cornerName(pixelsOf(field)), detail: pill ? `${field}, with pill buttons` : field }
}

function densityOf(theme: Theme): ThemeSummary['density'] {
  const size = theme.shared['--m4x-control-size-medium'] ?? defaults.control
  const pixels = pixelsOf(size)
  let name = 'Normal'

  if (pixels < 36) {
    name = 'Compact'
  } else if (pixels >= 40) {
    name = 'Roomy'
  }

  return { name, detail: `${size} controls` }
}

function motionOf(theme: Theme): ThemeSummary['motion'] {
  const base = theme.shared['--m4x-duration-base'] ?? defaults.duration
  const milliseconds = Number.parseFloat(base)
  let name = 'Normal'

  if (milliseconds <= 100) {
    name = 'Snappy'
  } else if (milliseconds >= 240) {
    name = 'Calm'
  }

  return { name, detail: `${base} for a change of state` }
}

function shadowName(medium: string | undefined): string {
  if (medium === undefined) {
    return 'Soft shadows'
  }

  if (medium === 'none') {
    return 'Flat'
  }

  if (/^\d+px \d+px 0 /.test(medium)) {
    return 'Hard shadows'
  }

  if (medium.includes('color-mix')) {
    return 'Glow'
  }

  return medium.includes('inset') ? 'Pressed edges' : 'Soft shadows'
}

function depthOf(theme: Theme): ThemeSummary['depth'] {
  const blur = theme.shared['--m4x-blur-floating']
  const frosted = blur !== undefined && Number.parseFloat(blur) > 0

  return {
    name: shadowName(theme.shared['--m4x-shadow-md']),
    detail: frosted ? `Menus and dialogs blur ${blur} behind them` : 'Menus stay solid',
  }
}

function linesOf(theme: Theme): ThemeSummary['lines'] {
  const width = theme.shared['--m4x-border-width'] ?? defaults.border
  const focus = theme.shared['--m4x-focus-width'] ?? defaults.focus

  return {
    name: Number.parseFloat(width) >= 2 ? 'Thick lines' : 'Thin lines',
    detail: `${width} borders, ${focus} focus ring`,
  }
}

function iconsOf(theme: Theme): ThemeSummary['icons'] {
  const stroke = theme.shared['--m4x-icon-stroke'] ?? defaults.stroke
  const weight = Number.parseFloat(stroke)
  let name = 'Regular'

  if (weight < 2) {
    name = 'Thin'
  } else if (weight > 2) {
    name = 'Bold'
  }

  return { name, detail: `${stroke} stroke` }
}

/** What a theme is like, read from the variables it sets and from dotm4x/ui for the rest. */
export function summarize(theme: Theme, mode: Mode): ThemeSummary {
  const own = theme[mode]
  const text = theme.shared['--m4x-font-family'] ?? defaults.family
  const display = theme.shared['--m4x-font-family-display']
  const mono = theme.shared['--m4x-font-family-mono'] ?? defaults.mono
  const faces: Face[] = [
    { label: 'Text', name: familyName(text), stack: text },
    ...(display !== undefined && familyName(display) !== familyName(text)
      ? [{ label: 'Headings', name: familyName(display), stack: display }]
      : []),
    { label: 'Code', name: familyName(mono), stack: mono },
  ]
  const picture = (token: string) => (own[token] ?? 'none') !== 'none'
  const corners = cornersOf(theme)
  const density = densityOf(theme)
  const motion = motionOf(theme)
  const depth = depthOf(theme)

  return {
    faces,
    colors: roles.map(([label, token]) => ({
      label,
      value: own[token] ?? defaults.colors[mode][label as keyof (typeof defaults.colors)['light']],
    })),
    corners,
    density,
    motion,
    depth,
    lines: linesOf(theme),
    icons: iconsOf(theme),
    pictures: [
      ...(picture('--m4x-image-primary') ? ['A gradient on the main action'] : []),
      ...(picture('--m4x-image-background') ? ['A pattern behind the page'] : []),
    ],
    character: [corners.name, density.name, motion.name, depth.name],
  }
}
