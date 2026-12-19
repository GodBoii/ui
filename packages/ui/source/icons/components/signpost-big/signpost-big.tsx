import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/signpost-big/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21V3' }],
  ['path', { d: 'M4 5h13l3 3-3 3H4z' }],
  ['path', { d: 'M20 13H8l-3 3 3 3h12z' }],
]

/**
 * A big signpost.
 */
export const SignpostBig = createAnimatedIcon({ name: 'SignpostBig', iconNode, ...ownMotion })
