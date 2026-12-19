import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heater/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 18, height: 12, rx: 2 }],
  ['path', { d: 'M7 8v12M11 8v12M15 8v12' }],
  ['path', { d: 'M8 4c0-1 1-1 1-2M12 4c0-1 1-1 1-2M16 4c0-1 1-1 1-2' }],
]

/**
 * A heater.
 */
export const Heater = createAnimatedIcon({ name: 'Heater', iconNode, ...ownMotion })
