import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gallery-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 4, width: 12, height: 16, rx: 2 }],
  ['path', { d: 'M2 4v16' }],
  ['path', { d: 'M22 4v16' }],
]

/**
 * A gallery that scrolls sideways.
 */
export const GalleryHorizontal = createAnimatedIcon({
  name: 'GalleryHorizontal',
  iconNode,
  ...ownMotion,
})
