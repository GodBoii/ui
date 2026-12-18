import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/picture-in-picture-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['rect', { x: 12, y: 12, width: 7, height: 5, rx: 1 }],
]

/**
 * A picture in a picture.
 */
export const PictureInPicture2 = createAnimatedIcon({
  name: 'PictureInPicture2',
  iconNode,
  ...ownMotion,
})
