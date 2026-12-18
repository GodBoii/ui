import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/broccoli/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 13a4 4 0 1 1 2-7 4 4 0 0 1 6 0 4 4 0 1 1 1 7z' }],
  ['path', { d: 'M10 13l1 8h2l1-8' }],
]

/**
 * Broccoli.
 */
export const Broccoli = createAnimatedIcon({ name: 'Broccoli', iconNode, ...ownMotion })
