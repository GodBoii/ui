import { type Constraints, formatLayoutNumber } from './layout.js'
import { toPixels } from './size.js'

export type Axis = 'horizontal' | 'vertical'

/** What a panel asks for, as lengths with units. */
export interface PanelRegistration {
  collapsedSize: string | undefined
  collapsible: boolean
  defaultSize: string | undefined
  disabled: boolean | undefined
  element: HTMLElement
  id: string
  maxSize: string | undefined
  minSize: string | undefined
  onResize: ((size: number) => void) | undefined
}

/** The size of the group that the panels share, in pixels. The handles between them are not in it. */
export function measureAxis(panels: readonly PanelRegistration[], axis: Axis): number {
  const horizontal = axis === 'horizontal'
  const first = panels[0]?.element.parentElement
  let scale = 1

  // A group that is zoomed or scaled reports sizes in screen pixels, and its layout is in its own.
  if (first) {
    const layoutSize = horizontal ? first.offsetWidth : first.offsetHeight
    const rect = first.getBoundingClientRect()
    const screenSize = horizontal ? rect.width : rect.height

    if (layoutSize > 0 && screenSize > 0 && Math.abs(screenSize - layoutSize) >= 1) {
      scale = screenSize / layoutSize
    }
  }

  return panels.reduce((total, { element }) => {
    const rect = element.getBoundingClientRect()
    const exact = (horizontal ? rect.width : rect.height) / scale
    const offset = horizontal ? element.offsetWidth : element.offsetHeight

    return total + (Math.abs(exact - offset) < 1 ? exact : offset)
  }, 0)
}

/** What the panels allow as percentages of the axis. A group with no size allows anything. */
export function deriveConstraints(
  panels: readonly PanelRegistration[],
  axisSize: number,
): Constraints[] {
  return panels.map((panel) => {
    if (axisSize === 0) {
      return {
        collapsedSize: 0,
        collapsible: panel.collapsible,
        defaultSize: undefined,
        disabled: panel.disabled,
        id: panel.id,
        maxSize: 100,
        minSize: 0,
      }
    }

    const percentage = (size: string | undefined): number | undefined => {
      const pixels = size === undefined ? undefined : toPixels(size, axisSize, panel.element)

      return pixels === undefined ? undefined : formatLayoutNumber((pixels / axisSize) * 100)
    }

    return {
      collapsedSize: percentage(panel.collapsedSize) ?? 0,
      collapsible: panel.collapsible,
      defaultSize: percentage(panel.defaultSize),
      disabled: panel.disabled,
      id: panel.id,
      maxSize: percentage(panel.maxSize) ?? 100,
      minSize: percentage(panel.minSize) ?? 0,
    }
  })
}

/** Panels in the order they are on the page. */
export function sortPanels(panels: Iterable<PanelRegistration>): PanelRegistration[] {
  return [...panels].sort((first, second) =>
    first.element.compareDocumentPosition(second.element) & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : 1,
  )
}

/**
 * Sets how the pointer looks over the whole page while a handle is dragged, so that it does not
 * change as it leaves the handle. It returns what undoes it.
 */
export function holdCursor(ownerDocument: Document, cursor: string): () => void {
  const style = ownerDocument.createElement('style')

  style.textContent = `*, *:hover { cursor: ${cursor} !important; }`
  ownerDocument.head.append(style)

  return () => {
    style.remove()
  }
}
