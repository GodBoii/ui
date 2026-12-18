import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/printer-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 9V3h10v6' }],
  ['path', { d: 'M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }],
  ['path', { d: 'M10.5 16L13.5 19' }],
  ['path', { d: 'M13.5 16L10.5 19' }],
  ['rect', { x: 7, y: 14, width: 10, height: 7, rx: 1 }],
]

/**
 * A failed print.
 */
export const PrinterX = createAnimatedIcon({ name: 'PrinterX', iconNode, ...ownMotion })
