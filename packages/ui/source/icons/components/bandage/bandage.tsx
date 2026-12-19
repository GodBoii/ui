import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bandage/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 20, height: 10, rx: 3 }],
  ['path', { d: 'M9 7v10' }],
  ['path', { d: 'M15 7v10' }],
  ['path', { d: 'M11.5 11h.01M12.5 13h.01' }],
]

/**
 * A bandage.
 */
export const Bandage = createAnimatedIcon({ name: 'Bandage', iconNode, ...ownMotion })
