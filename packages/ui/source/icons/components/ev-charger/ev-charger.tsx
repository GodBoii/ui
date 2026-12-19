import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ev-charger/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 10, height: 18, rx: 2 }],
  ['path', { d: 'M3 21h12' }],
  ['path', { d: 'M9 7l-2 3h3l-2 3' }],
  ['path', { d: 'M13 9h3a2 2 0 0 1 2 2v5a2 2 0 0 0 4 0V8l-2-2' }],
]

/**
 * An electric car charger.
 */
export const EvCharger = createAnimatedIcon({ name: 'EvCharger', iconNode, ...ownMotion })
