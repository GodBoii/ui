import {
  bauhaus,
  brutal,
  chrome,
  clay,
  memphis,
  neon,
  pocket,
  vapor,
} from './designs/expressive.ts'
import { civic, glass, graphite, market, mica, swiss } from './designs/languages.ts'
import { blueprint, newsprint, notebook, phosphor } from './designs/materials.ts'
import { coffee, fjord, moss, nightshade, pastel, sunlit } from './designs/palettes.ts'
import { frontier } from './frontier.ts'
import { kite } from './kite.ts'
import { material } from './material.ts'
import { calmMotion, heights, radii, scale, snappyMotion } from './scales.ts'
import type { Theme } from './theme.ts'

function accent(light: string, dark: string, onDark: string): Pick<Theme, 'dark' | 'light'> {
  const set = (color: string, on: string, toward: string) => ({
    '--m4x-color-primary': color,
    '--m4x-color-on-primary': on,
    '--m4x-color-primary-hover': `color-mix(in srgb, ${color}, ${toward} 12%)`,
    '--m4x-color-primary-active': `color-mix(in srgb, ${color}, ${toward} 24%)`,
    '--m4x-color-focus': color,
  })

  return { light: set(light, '#ffffff', 'black'), dark: set(dark, onDark, 'white') }
}

export interface Accent {
  name: string
  swatch: string
  colors: Pick<Theme, 'dark' | 'light'>
}

export const accents: readonly Accent[] = [
  { name: 'Ink', swatch: '#171717', colors: { light: {}, dark: {} } },
  { name: 'Blue', swatch: '#1d4ed8', colors: accent('#1d4ed8', '#7ab0ff', '#0b1220') },
  { name: 'Violet', swatch: '#6d28d9', colors: accent('#6d28d9', '#b794ff', '#170b2e') },
  { name: 'Teal', swatch: '#0f766e', colors: accent('#0f766e', '#5eead4', '#031412') },
  { name: 'Green', swatch: '#166534', colors: accent('#166534', '#6fdc98', '#06180d') },
  { name: 'Rose', swatch: '#be123c', colors: accent('#be123c', '#ff8aa2', '#2a0610') },
  { name: 'Amber', swatch: '#92400e', colors: accent('#92400e', '#fbbf5b', '#241403') },
]

/** An accent of any color the visitor picks. */
export function customAccent(color: string): Pick<Theme, 'dark' | 'light'> {
  return accent(color, `color-mix(in srgb, ${color}, white 45%)`, '#0b0b0b')
}

const accentTokens = Object.keys(accents[1]?.colors.light ?? {})

/** The theme with another accent, keeping every other choice. */
export function withAccent(theme: Theme, colors: Pick<Theme, 'dark' | 'light'>): Theme {
  const without = (values: { [token: string]: string }) =>
    Object.fromEntries(Object.entries(values).filter(([token]) => !accentTokens.includes(token)))

  return {
    ...theme,
    light: { ...without(theme.light), ...colors.light },
    dark: { ...without(theme.dark), ...colors.dark },
  }
}

/** A quick choice: the variables each of its answers sets. An empty answer is dotm4x/ui's own. */
export interface Choice {
  label: string
  options: readonly { label: string; value: string; tokens: { [token: string]: string } }[]
}

export const corners: Choice = {
  label: 'Corners',
  options: [
    { label: 'None', value: 'none', tokens: radii(['0', '0', '0', '0', '0', '0', '0']) },
    {
      label: 'Small',
      value: 'small',
      tokens: radii(['0.125rem', '0.25rem', '0.375rem', '0.5rem', '0.75rem', '1rem', '0.5rem']),
    },
    { label: 'Medium', value: 'default', tokens: {} },
    {
      label: 'Large',
      value: 'large',
      tokens: radii(['0.5rem', '1rem', '1.25rem', '1.75rem', '2.25rem', '2.75rem', '9999px']),
    },
  ],
}

export const typefaces: Choice = {
  label: 'Typeface',
  options: [
    { label: 'Geist', value: 'default', tokens: {} },
    {
      label: 'System',
      value: 'system',
      tokens: { '--m4x-font-family': 'system-ui, sans-serif' },
    },
    {
      label: 'Serif',
      value: 'serif',
      tokens: { '--m4x-font-family': "'Iowan Old Style', Georgia, serif" },
    },
    {
      label: 'Mono',
      value: 'mono',
      tokens: { '--m4x-font-family': 'var(--m4x-font-family-mono)' },
    },
  ],
}

export const density: Choice = {
  label: 'Density',
  options: [
    { label: 'Compact', value: 'compact', tokens: heights(['1.5rem', '1.75rem', '2rem']) },
    { label: 'Normal', value: 'default', tokens: {} },
    { label: 'Roomy', value: 'roomy', tokens: heights(['2rem', '2.5rem', '2.75rem']) },
  ],
}

export const icons: Choice = {
  label: 'Icons',
  options: [
    { label: 'Thin', value: 'thin', tokens: { '--m4x-icon-stroke': '1.5' } },
    { label: 'Regular', value: 'default', tokens: {} },
    { label: 'Bold', value: 'bold', tokens: { '--m4x-icon-stroke': '2.5' } },
  ],
}

export const shadows: Choice = {
  label: 'Shadows',
  options: [
    {
      label: 'None',
      value: 'none',
      tokens: scale('shadow', ['sm', 'md', 'lg'], ['none', 'none', 'none']),
    },
    { label: 'Soft', value: 'default', tokens: {} },
    {
      label: 'Strong',
      value: 'strong',
      tokens: scale(
        'shadow',
        ['sm', 'md', 'lg'],
        [
          '0 2px 4px var(--m4x-color-shadow-strong)',
          '0 6px 16px var(--m4x-color-shadow-strong)',
          '0 16px 40px var(--m4x-color-shadow-strong)',
        ],
      ),
    },
    {
      label: 'Hard',
      value: 'hard',
      tokens: scale(
        'shadow',
        ['sm', 'md', 'lg'],
        [
          '2px 2px 0 var(--m4x-color-text)',
          '4px 4px 0 var(--m4x-color-text)',
          '6px 6px 0 var(--m4x-color-text)',
        ],
      ),
    },
    {
      label: 'Glow',
      value: 'glow',
      tokens: scale(
        'shadow',
        ['sm', 'md', 'lg'],
        [
          '0 0 6px color-mix(in srgb, var(--m4x-color-primary) 45%, transparent)',
          '0 0 14px color-mix(in srgb, var(--m4x-color-primary) 45%, transparent)',
          '0 0 28px color-mix(in srgb, var(--m4x-color-primary) 50%, transparent)',
        ],
      ),
    },
  ],
}

export const motion: Choice = {
  label: 'Motion',
  options: [
    {
      label: 'Calm',
      value: 'calm',
      tokens: calmMotion,
    },
    { label: 'Normal', value: 'default', tokens: {} },
    {
      label: 'Snappy',
      value: 'snappy',
      tokens: snappyMotion,
    },
  ],
}

const choices = [corners, typefaces, density, shadows, motion]

/** Which answer of a choice the theme holds, or nothing when it was set by hand. */
export function answerOf(theme: Theme, choice: Choice): string | undefined {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const held = [...names].filter((name) => theme.shared[name] !== undefined)

  return choice.options.find(
    (option) =>
      held.length === Object.keys(option.tokens).length &&
      held.every((name) => option.tokens[name] === theme.shared[name]),
  )?.value
}

/** The theme with another answer to one choice. */
export function withAnswer(theme: Theme, choice: Choice, value: string): Theme {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const rest = Object.fromEntries(
    Object.entries(theme.shared).filter(([token]) => !names.has(token)),
  )
  const chosen = choice.options.find((option) => option.value === value)

  return { ...theme, shared: { ...rest, ...chosen?.tokens } }
}

/** `color` is the name of one of the accents, or any hex color that holds white text. */
function preset(name: string, color: string, answers: readonly [Choice, string][]): Theme {
  const colors = color.startsWith('#')
    ? customAccent(color)
    : (accents.find((item) => item.name === color)?.colors ?? { light: {}, dark: {} })
  const start: Theme = { name, light: {}, dark: {}, shared: {} }

  return answers.reduce(
    (theme, [choice, value]) => withAnswer(theme, choice, value),
    withAccent(start, colors),
  )
}

export interface CatalogTheme {
  theme: Theme
  description: string
  tags: readonly string[]
}

function entry(description: string, tags: readonly string[], theme: Theme): CatalogTheme {
  return { description, tags, theme }
}

/** The themes the site offers. They are written here: there is nothing to upload to yet. */
export const catalog: readonly CatalogTheme[] = [
  entry('The theme dotm4x/ui ships with.', ['Minimal'], preset('default', 'Ink', [])),
  entry(
    'Neutral surfaces, subtle blue accents, and generous rounded controls.',
    ['Minimal', 'Soft', 'Calm'],
    material,
  ),
  entry(
    'Ocean aqua, cool lilac, generous rounded shapes, and a light geometric face.',
    ['Soft', 'Playful', 'Colorful'],
    kite,
  ),
  entry(
    'Pure black and white accents on deep charcoal surfaces.',
    ['Minimal', 'Editorial'],
    frontier,
  ),
  entry(
    'Translucent panels over a soft gradient, with menus and dialogs that blur what is behind them.',
    ['Soft', 'Colorful', 'Translucent'],
    glass,
  ),
  entry('Quiet layers, a plain blue, and barely rounded corners.', ['Minimal', 'Calm'], mica),
  entry(
    'Square corners, thin lines, and one blue, for dense enterprise screens.',
    ['Technical', 'Dense'],
    graphite,
  ),
  entry('Soft corners, a calm green, and plenty of air.', ['Soft', 'Calm'], market),
  entry(
    'Big text, thick lines, and a focus ring nobody can miss, for public services.',
    ['Accessible', 'Bold'],
    civic,
  ),
  entry('A grid, black type, and a single red, with no ornament.', ['Editorial', 'Bold'], swiss),
  entry(
    'Thick black lines, flat colors, and shadows with no blur.',
    ['Bold', 'Playful', 'Colorful'],
    brutal,
  ),
  entry(
    'Puffy, rounded, and pastel, as if pressed out of soft material.',
    ['Soft', 'Playful'],
    clay,
  ),
  entry('A near-black page, hot magenta, and edges that glow.', ['Bold', 'Colorful'], neon),
  entry('Pink, violet, and cyan in one gradient, with wide type.', ['Retro', 'Colorful'], vapor),
  entry('Brushed steel, a glossy blue, and a bright edge on raised things.', ['Retro'], chrome),
  entry(
    'Loud colors, thick lines, and stripes across the page.',
    ['Retro', 'Playful', 'Bold'],
    memphis,
  ),
  entry(
    'Primary red, yellow, and black on warm paper, with only straight lines.',
    ['Editorial', 'Bold'],
    bauhaus,
  ),
  entry(
    'Four greens and a pixel face, like a handheld from the 90s.',
    ['Retro', 'Playful'],
    pocket,
  ),
  entry(
    'Green phosphor on black and a monospaced face, for tools that live in a terminal.',
    ['Technical', 'Retro'],
    phosphor,
  ),
  entry(
    'Cyanotype blue, fine white lines, and a drafting grid under the page.',
    ['Technical', 'Editorial'],
    blueprint,
  ),
  entry(
    'Warm paper, black ink, a serif for text, and rules instead of shadows.',
    ['Editorial', 'Calm'],
    newsprint,
  ),
  entry(
    'Cream pages with blue ink, ruled lines, and a handwritten title.',
    ['Editorial', 'Playful', 'Calm'],
    notebook,
  ),
  entry('Cold, muted blues and snow whites.', ['Calm', 'Minimal'], fjord),
  entry(
    'A dark violet page with pink, green, and cyan, for editors at night.',
    ['Technical', 'Colorful'],
    nightshade,
  ),
  entry('Soft pastels on a muted mauve, gentle and a little sweet.', ['Soft', 'Colorful'], pastel),
  entry(
    'Cream and slate with a clear blue, tuned for reading in daylight.',
    ['Calm', 'Technical'],
    sunlit,
  ),
  entry(
    'Browns and cream with a serif for headings and warm shadows.',
    ['Calm', 'Editorial'],
    coffee,
  ),
  entry('Greens from moss and stone, organic corners, and slow movement.', ['Calm', 'Soft'], moss),
]

export const presets: readonly Theme[] = catalog.map(({ theme }) => theme)

/** The themes with the tag, if one is given, whose name, description or tags hold the words. */
export function findThemes(query: string, tag: string | null): readonly CatalogTheme[] {
  const words = query.trim().toLowerCase()

  return catalog.filter(
    ({ theme, description, tags }) =>
      (tag === null || tags.includes(tag)) &&
      [theme.name, description, ...tags].join(' ').toLowerCase().includes(words),
  )
}

/** The themes that share the most tags with one, the catalogue order breaking ties. */
export function relatedThemes(name: string, limit = 3): readonly CatalogTheme[] {
  const tags = catalog.find(({ theme }) => theme.name === name)?.tags ?? []
  const shared = (item: CatalogTheme) => item.tags.filter((tag) => tags.includes(tag)).length

  return catalog
    .filter((item) => item.theme.name !== name && shared(item) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit)
}

/** A theme made of an answer to every choice, picked by `pick`, which gives a number below 1. */
export function shuffled(name: string, pick: () => number): Theme {
  const one = <TItem>(items: readonly TItem[]) => items[Math.floor(pick() * items.length)]
  const start = withAccent(
    { name, light: {}, dark: {}, shared: {} },
    one(accents)?.colors ?? { light: {}, dark: {} },
  )

  return choices.reduce(
    (theme, choice) => withAnswer(theme, choice, one(choice.options)?.value ?? 'default'),
    start,
  )
}
