import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/opacity/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M7 15h.01M12 15h.01M17 15h.01M9.5 18h.01M14.5 18h.01' }],
]

/**
 * Opacity.
 */
export const Opacity = createAnimatedIcon({ name: 'Opacity', iconNode, ...ownMotion })
