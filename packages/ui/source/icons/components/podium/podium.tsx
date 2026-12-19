import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/podium/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 6, width: 6, height: 15, rx: 1 }],
  ['path', { d: 'M3 11h6v10H3z' }],
  ['path', { d: 'M15 14h6v7h-6z' }],
]

/**
 * A podium.
 */
export const Podium = createAnimatedIcon({ name: 'Podium', iconNode, ...ownMotion })
