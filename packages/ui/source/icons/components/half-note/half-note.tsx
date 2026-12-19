import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/half-note/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 9, cy: 18, rx: 3.5, ry: 2.5 }],
  ['path', { d: 'M12.5 18V3' }],
]

/**
 * A half note.
 */
export const HalfNote = createAnimatedIcon({ name: 'HalfNote', iconNode, ...ownMotion })
