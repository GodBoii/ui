import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/footprints/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 13c-1-4 0-8 2-8s3 3 2 8z' }],
  ['path', { d: 'M5 16a2 2 0 0 0 4 0' }],
  ['path', { d: 'M15 17c-1-4 0-8 2-8s3 3 2 8z' }],
  ['path', { d: 'M15 20a2 2 0 0 0 4 0' }],
]

/**
 * Footprints.
 */
export const Footprints = createAnimatedIcon({ name: 'Footprints', iconNode, ...ownMotion })
