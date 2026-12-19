import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-exclamation-point/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7' }],
  ['path', { d: 'M17 9l-12 12' }],
  ['path', { d: 'M18.5 14v4' }],
  ['path', { d: 'M18.5 21h.01' }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * An image that failed.
 */
export const ImageExclamationPoint = createAnimatedIcon({
  name: 'ImageExclamationPoint',
  iconNode,
  ...ownMotion,
})
