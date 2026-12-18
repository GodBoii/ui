import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/nfc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 8a6 6 0 0 1 0 8' }],
  ['path', { d: 'M10 6a9 9 0 0 1 0 12' }],
  ['path', { d: 'M14 4a12 12 0 0 1 0 16' }],
  ['path', { d: 'M18 2a15 15 0 0 1 0 20' }],
]

/**
 * Contactless.
 */
export const Nfc = createAnimatedIcon({ name: 'Nfc', iconNode, ...ownMotion })
