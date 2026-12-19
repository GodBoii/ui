import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gallery-vertical-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 10, width: 16, height: 12, rx: 2 }],
  ['path', { d: 'M5 2h14' }],
  ['path', { d: 'M5 6h14' }],
]

/**
 * A gallery at its end.
 */
export const GalleryVerticalEnd = createAnimatedIcon({
  name: 'GalleryVerticalEnd',
  iconNode,
  ...ownMotion,
})
