import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/smartphone-nfc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 3, width: 10, height: 18, rx: 2 }],
  ['path', { d: 'M16 9a4 4 0 0 1 0 6' }],
  ['path', { d: 'M19 7a7 7 0 0 1 0 10' }],
]

/**
 * A phone that pays.
 */
export const SmartphoneNfc = createAnimatedIcon({ name: 'SmartphoneNfc', iconNode, ...ownMotion })
