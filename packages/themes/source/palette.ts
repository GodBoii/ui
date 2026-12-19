import type { Theme } from './theme.ts'

type Rgb = readonly [number, number, number]

const white: Rgb = [255, 255, 255]
const black: Rgb = [0, 0, 0]

function parse(value: string): Rgb {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value)?.[1]

  if (!hex) {
    throw new Error(`A palette color is a hex color, and "${value}" is not.`)
  }

  const full =
    hex.length === 3
      ? hex
          .split('')
          .map((digit) => digit + digit)
          .join('')
      : hex

  return [0, 2, 4].map((start) =>
    Number.parseInt(full.slice(start, start + 2), 16),
  ) as unknown as Rgb
}

const hex = (color: Rgb): string =>
  `#${color
    .map((part) =>
      Math.round(Math.min(255, Math.max(0, part)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`

/** `amount` of `b` in `a`, as `color-mix(in srgb, …)` does. */
function mix(a: Rgb, b: Rgb, amount: number): Rgb {
  return [0, 1, 2].map(
    (index) => (a[index] ?? 0) * (1 - amount) + (b[index] ?? 0) * amount,
  ) as unknown as Rgb
}

function luminance(color: Rgb): number {
  const [r = 0, g = 0, b = 0] = color.map((part) => {
    const unit = part / 255

    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: Rgb, b: Rgb): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)

  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05)
}

/** The color moved toward `target` until it holds `minimum` against every background. */
function ensure(color: Rgb, backgrounds: readonly Rgb[], minimum: number, target: Rgb): Rgb {
  for (let amount = 0; amount <= 1; amount += 0.02) {
    const candidate = mix(color, target, amount)

    if (backgrounds.every((background) => contrast(candidate, background) >= minimum)) {
      return candidate
    }
  }

  return target
}

/** What one mode of a palette says. Every color is a hex color, and everything else follows from them. */
export interface ModePalette {
  background: string
  surface: string
  text: string
  primary: string
  /** Text on the primary color. The one of the two ends that reads best when it is left out. */
  onPrimary?: string
  /** The lines of the interface. They are a share of the text color when left out. */
  border?: string
  /** What fills a floating surface, such as a menu: any CSS color, so a theme can let the page through. */
  floating?: string
  /** The color of the focus ring. The primary color, or the text color when that is too pale, if left out. */
  focus?: string
  /** A second color for secondary buttons. A tint of the text color when left out. */
  secondary?: string
}

const statuses = {
  danger: { light: '#b91c1c', dark: '#f87171' },
  success: { light: '#166534', dark: '#86efac' },
  warning: { light: '#854d0e', dark: '#fde68a' },
  info: { light: '#1e40af', dark: '#93c5fd' },
}

/** The color roles of one mode, each worked out so that the contrasts a theme must meet hold. */
function roles(mode: 'dark' | 'light', palette: ModePalette): { [token: string]: string } {
  const dark = mode === 'dark'
  const background = parse(palette.background)
  const surface = parse(palette.surface)
  const text = parse(palette.text)
  const primary = parse(palette.primary)
  const away = dark ? white : black
  const solids = [background, surface]
  const tint = (share: number, over = surface) => mix(over, text, share)
  const line = (share: number) => palette.border ?? hex(mix(background, text, share))
  const muted = ensure(mix(text, background, 0.32), solids, 4.6, text)
  const onPrimary =
    palette.onPrimary === undefined
      ? [white, black].reduce((best, next) =>
          contrast(next, primary) > contrast(best, primary) ? next : best,
        )
      : parse(palette.onPrimary)
  const secondary = palette.secondary === undefined ? tint(0.07) : parse(palette.secondary)
  const onSecondary = ensure(text, [secondary], 4.6, dark ? white : black)
  const focus = ensure(parse(palette.focus ?? palette.primary), solids, 3.1, text)
  const colors: { [token: string]: string } = {
    '--m4x-color-primary': hex(primary),
    '--m4x-color-on-primary': hex(onPrimary),
    '--m4x-color-primary-hover': hex(mix(primary, away, 0.14)),
    '--m4x-color-primary-active': hex(mix(primary, away, 0.26)),
    '--m4x-color-secondary': hex(secondary),
    '--m4x-color-on-secondary': hex(onSecondary),
    '--m4x-color-secondary-hover': hex(mix(secondary, text, 0.05)),
    '--m4x-color-secondary-active': hex(mix(secondary, text, 0.1)),
    '--m4x-color-background': hex(background),
    '--m4x-color-surface': hex(surface),
    '--m4x-color-surface-raised': hex(surface),
    '--m4x-color-surface-floating': palette.floating ?? hex(surface),
    '--m4x-color-surface-sunken': hex(mix(background, text, dark ? 0.04 : 0.03)),
    '--m4x-color-surface-hover': hex(tint(0.05)),
    '--m4x-color-surface-active': hex(tint(0.1)),
    '--m4x-color-surface-highlight': hex(tint(0.08)),
    '--m4x-color-text': hex(text),
    '--m4x-color-text-muted': hex(muted),
    '--m4x-color-text-subtle': hex(ensure(mix(text, background, 0.5), solids, 3.2, text)),
    '--m4x-color-text-inverse': hex(background),
    '--m4x-color-border': line(0.14),
    '--m4x-color-border-strong':
      palette.border === undefined
        ? hex(mix(background, text, 0.26))
        : hex(mix(parse(palette.border), text, 0.35)),
    '--m4x-color-border-subtle':
      palette.border === undefined
        ? hex(mix(background, text, 0.08))
        : hex(mix(parse(palette.border), background, 0.5)),
    '--m4x-color-border-disabled': hex(mix(background, text, 0.1)),
    '--m4x-color-focus': hex(focus),
    '--m4x-color-disabled': hex(tint(0.06)),
    '--m4x-color-on-disabled': hex(mix(text, background, 0.55)),
  }

  for (const [name, base] of Object.entries(statuses)) {
    const own = parse(base[mode])
    const subtle = mix(background, own, dark ? 0.16 : 0.1)
    const strong = ensure(own, [background, surface, subtle], 4.6, away)

    colors[`--m4x-color-${name}`] = hex(strong)
    colors[`--m4x-color-${name}-subtle`] = hex(subtle)
    colors[`--m4x-color-${name}-border`] = hex(mix(background, strong, 0.35))
  }

  return colors
}

/** A theme from one palette for each mode, and what it says that is not color. */
export function makeTheme(
  name: string,
  palettes: { light: ModePalette; dark: ModePalette },
  shared: { [token: string]: string } = {},
  /** Variables of one mode that the palette does not say: a translucent surface, or a picture behind the page. */
  extra: { light?: { [token: string]: string }; dark?: { [token: string]: string } } = {},
): Theme {
  return {
    name,
    light: { ...roles('light', palettes.light), ...extra.light },
    dark: { ...roles('dark', palettes.dark), ...extra.dark },
    shared,
  }
}
