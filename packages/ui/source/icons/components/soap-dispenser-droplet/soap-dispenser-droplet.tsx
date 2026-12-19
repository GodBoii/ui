import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/soap-dispenser-droplet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 7h6v3H8z' }],
  ['path', { d: 'M10 7V4h5' }],
  ['path', { d: 'M6 10h10v11H6z' }],
  ['path', { d: 'M11 13c1 2 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 1-1.5 2-3.5z' }],
]

/**
 * A soap dispenser.
 */
export const SoapDispenserDroplet = createAnimatedIcon({
  name: 'SoapDispenserDroplet',
  iconNode,
  ...ownMotion,
})
