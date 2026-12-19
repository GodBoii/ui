import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/printer-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 7h18' }],
  ['path', { d: 'M10 7v4h4V7' }],
  ['path', { d: 'M12 11v2' }],
  ['path', { d: 'M8 17h8' }],
]

/**
 * A 3D printer.
 */
export const Printer3d = createAnimatedIcon({ name: 'Printer3d', iconNode, ...ownMotion })
