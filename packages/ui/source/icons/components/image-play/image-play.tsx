import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7' }],
  ['path', { d: 'M17 9l-12 12' }],
  ['path', { d: 'M16 15v6l5-3z' }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * An animated image.
 */
export const ImagePlay = createAnimatedIcon({ name: 'ImagePlay', iconNode, ...ownMotion })
