import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lambda/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 20l6-10' }],
  ['path', { d: 'M7 4h1a2 2 0 0 1 2 1.5l4.5 13A2 2 0 0 0 16.5 20H18' }],
]

/**
 * The letter lambda.
 */
export const Lambda = createAnimatedIcon({ name: 'Lambda', iconNode, ...ownMotion })
