import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7' }],
  ['path', { d: 'M17 9l-12 12' }],
  [
    'path',
    {
      d: 'M18.5 15.35C18.68 17.1 19.9 18.32 21.65 18.5C19.9 18.68 18.68 19.9 18.5 21.65C18.32 19.9 17.1 18.68 15.35 18.5C17.1 18.32 18.32 17.1 18.5 15.35z',
    },
  ],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * A generated image.
 */
export const ImageSparkles = createAnimatedIcon({ name: 'ImageSparkles', iconNode, ...ownMotion })
