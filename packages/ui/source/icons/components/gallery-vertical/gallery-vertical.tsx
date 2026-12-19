import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gallery-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 6, width: 16, height: 12, rx: 2 }],
  ['path', { d: 'M4 2h16' }],
  ['path', { d: 'M4 22h16' }],
]

/**
 * A gallery that scrolls up and down.
 */
export const GalleryVertical = createAnimatedIcon({
  name: 'GalleryVertical',
  iconNode,
  ...ownMotion,
})
