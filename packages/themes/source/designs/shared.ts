import { radii, scale } from '../scales.ts'

/** A family from Google Fonts, written as the font picker writes it, so that the theme loads it. */
const family = (name: string, kind: 'cursive' | 'monospace' | 'sans-serif' | 'serif') =>
  `'${name}', ${kind}`

type Face = readonly [name: string, kind?: 'cursive' | 'monospace' | 'sans-serif' | 'serif']

/** The families of a theme: text, headings when they differ, and code. */
export function fonts(text: Face, display?: Face, mono?: Face): { [token: string]: string } {
  const one = ([name, kind = 'sans-serif']: Face) => family(name, kind)

  return {
    '--m4x-font-family': one(text),
    ...(display ? { '--m4x-font-family-display': one(display) } : {}),
    ...(mono ? { '--m4x-font-family-mono': one(mono) } : {}),
  }
}

/** The steps of the corner scale, smallest first, and the roles that follow them. */
export function corners(
  steps: readonly [string, string, string, string, string, string, string],
  roles: { field?: string; action?: string; surface?: string; overlay?: string } = {},
): { [token: string]: string } {
  return {
    ...radii(steps),
    ...(roles.field ? { '--m4x-radius-field': roles.field } : {}),
    ...(roles.action ? { '--m4x-radius-action': roles.action } : {}),
    ...(roles.surface ? { '--m4x-radius-surface': roles.surface } : {}),
    ...(roles.overlay ? { '--m4x-radius-overlay': roles.overlay } : {}),
  }
}

/** The three steps of shadow, smallest first. */
export const shadows = (
  small: string,
  medium: string,
  large: string,
): { [token: string]: string } => scale('shadow', ['sm', 'md', 'lg'], [small, medium, large])

/** The widths of the lines of the interface, of the finer ones, and of the focus ring. */
export const lines = (
  width: string,
  subtle = '1px',
  focus = '2px',
): { [token: string]: string } => ({
  '--m4x-border-width': width,
  '--m4x-border-width-subtle': subtle,
  '--m4x-focus-width': focus,
})
