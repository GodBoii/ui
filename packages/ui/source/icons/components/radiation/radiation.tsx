import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radiation/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 1.5 }],
  ['path', { d: 'M12 10.5L9 5a8 8 0 0 1 6 0z' }],
  ['path', { d: 'M13.3 12.8l3 5.4a8 8 0 0 0 3-5.2z' }],
  ['path', { d: 'M10.7 12.8l-3 5.4a8 8 0 0 1-3-5.2z' }],
]

/**
 * A radiation sign.
 */
export const Radiation = createAnimatedIcon({ name: 'Radiation', iconNode, ...ownMotion })
