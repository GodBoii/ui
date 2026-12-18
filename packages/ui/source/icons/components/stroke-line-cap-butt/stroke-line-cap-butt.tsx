import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-line-cap-butt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h12v10H3' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M15 12h.01' }],
]

/**
 * A line that ends flat.
 */
export const StrokeLineCapButt = createAnimatedIcon({
  name: 'StrokeLineCapButt',
  iconNode,
  ...ownMotion,
})
