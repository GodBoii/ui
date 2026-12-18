import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gallery-thumbnails/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 13, rx: 2 }],
  ['path', { d: 'M4 21h1M9.5 21h1M14.5 21h1M19 21h1' }],
]

/**
 * A gallery with thumbnails.
 */
export const GalleryThumbnails = createAnimatedIcon({
  name: 'GalleryThumbnails',
  iconNode,
  ...ownMotion,
})
