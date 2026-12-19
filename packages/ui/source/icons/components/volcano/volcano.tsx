import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volcano/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21l6-11h6l6 11z' }],
  ['path', { d: 'M9 10c0-2 1-3 3-3s3 1 3 3' }],
  ['path', { d: 'M10 4l1 2M14 4l-1 2M12 2v3' }],
]

/**
 * A volcano.
 */
export const Volcano = createAnimatedIcon({ name: 'Volcano', iconNode, ...ownMotion })
