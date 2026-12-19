import type { ResizableSize } from '../types.js'

/** Converts a public size into a length with a unit: a bare number is a percentage. */
export function toLayoutSize(size: ResizableSize): string {
  return typeof size === 'number' ? `${String(size)}%` : size
}

/** The pixels a length with a unit takes, where `axisSize` is what 100% is. */
export function toPixels(size: string, axisSize: number, element: HTMLElement): number | undefined {
  const value = Number.parseFloat(size)
  const view = element.ownerDocument.defaultView

  if (size.endsWith('%')) {
    return (value / 100) * axisSize
  }

  if (size.endsWith('px')) {
    return value
  }

  if (size.endsWith('rem') && view) {
    return (
      value *
      Number.parseFloat(view.getComputedStyle(element.ownerDocument.documentElement).fontSize)
    )
  }

  if (size.endsWith('em') && view) {
    return value * Number.parseFloat(view.getComputedStyle(element).fontSize)
  }

  if (size.endsWith('vh') && view) {
    return (value / 100) * view.innerHeight
  }

  if (size.endsWith('vw') && view) {
    return (value / 100) * view.innerWidth
  }

  return undefined
}
