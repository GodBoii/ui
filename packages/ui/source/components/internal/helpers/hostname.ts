/** The site of an address, without `www.`, or an empty text when it is not an absolute address. */
export function hostname(address: string): string {
  try {
    return new URL(address).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
