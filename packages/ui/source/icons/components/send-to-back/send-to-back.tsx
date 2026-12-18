import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/send-to-back/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 8, height: 8, rx: 1 }],
  ['rect', { x: 13, y: 13, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M14 7h3v3M10 17H7v-3' }],
]

/**
 * Sends to the back.
 */
export const SendToBack = createAnimatedIcon({ name: 'SendToBack', iconNode, ...ownMotion })
