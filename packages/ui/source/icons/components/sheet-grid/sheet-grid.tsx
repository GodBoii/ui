import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sheet-grid/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h18M3 15h18' }],
  ['path', { d: 'M9 9v12M15 9v12' }],
]

/**
 * A sheet of cells.
 */
export const SheetGrid = createAnimatedIcon({ name: 'SheetGrid', iconNode, ...ownMotion })
