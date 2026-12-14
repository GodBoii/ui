const scheme = /^([a-z][a-z\d+.-]*):/i

/**
 * Returns the address when it is safe to follow or to load, and `undefined` otherwise. Links
 * accept `http`, `https`, `mailto`, and `tel`, images accept `http` and `https`, and an address
 * without a scheme, such as `/docs` or `#top`, is always accepted. Anything else, such as
 * `javascript:`, is refused, also when it is hidden with spaces or control characters.
 */
export function safeUrl(url: string, image = false): string | undefined {
  const trimmed = url.trim()
  const match = scheme.exec(trimmed.replace(/[\s\p{Cc}]/gu, ''))

  if (trimmed === '') {
    return undefined
  }

  if (!match) {
    return trimmed
  }

  const allowed = image ? ['http', 'https'] : ['http', 'https', 'mailto', 'tel']

  return allowed.includes((match[1] ?? '').toLowerCase()) ? trimmed : undefined
}
