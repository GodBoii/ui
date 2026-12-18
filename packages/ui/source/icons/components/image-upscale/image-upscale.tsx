import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-upscale/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M3 16l4-4 5 5' }],
  ['path', { d: 'M14 3h7v7' }],
  ['path', { d: 'M21 3l-6 6' }],
]

/**
 * Upscales an image.
 */
export const ImageUpscale = createAnimatedIcon({ name: 'ImageUpscale', iconNode, ...ownMotion })
