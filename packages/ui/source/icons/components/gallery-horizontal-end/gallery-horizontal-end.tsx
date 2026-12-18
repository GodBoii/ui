import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gallery-horizontal-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 10, y: 4, width: 12, height: 16, rx: 2 }],
  ['path', { d: 'M2 5v14' }],
  ['path', { d: 'M6 5v14' }],
]

/**
 * A gallery at its end.
 */
export const GalleryHorizontalEnd = createAnimatedIcon({
  name: 'GalleryHorizontalEnd',
  iconNode,
  ...ownMotion,
})
