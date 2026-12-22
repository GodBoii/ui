import { decodeTheme, type Theme } from '@dotm4x/ui-themes/theme'

/**
 * Reads the theme a hash carries. The hash keeps the parameter percent-encoded, which
 * `decodeTheme` reads, unlike `URLSearchParams`, which would decode it a second time.
 */
export function themeFromHash(hash: string): Theme | undefined {
  const parameter = hash
    .replace(/^#/, '')
    .split('&')
    .find((part) => part.startsWith('theme='))
  const encoded = parameter?.slice('theme='.length)

  return encoded ? decodeTheme(encoded) : undefined
}
