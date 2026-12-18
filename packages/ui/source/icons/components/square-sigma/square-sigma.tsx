import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-sigma/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15.3 8.7L15.3 7.6L8.7 7.6L12 12L8.7 16.4L15.3 16.4L15.3 15.3' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A sum in a square.
 */
export const SquareSigma = createAnimatedIcon({ name: 'SquareSigma', iconNode, ...ownMotion })
