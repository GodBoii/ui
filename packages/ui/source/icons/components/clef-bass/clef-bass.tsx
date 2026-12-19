import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clef-bass/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9a5 5 0 0 1 10 0c0 5-5 9-10 11' }],
  ['path', { d: 'M19 8h.01M19 13h.01' }],
  ['circle', { cx: 6, cy: 9, r: 1 }],
]

/**
 * A bass clef.
 */
export const ClefBass = createAnimatedIcon({ name: 'ClefBass', iconNode, ...ownMotion })
