import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/loader-pinwheel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12a4 4 0 0 1 4-4' }],
  ['path', { d: 'M12 12a4 4 0 0 1-4 4' }],
  ['path', { d: 'M12 12a4 4 0 0 1-4-4' }],
  ['path', { d: 'M12 12a4 4 0 0 1 4 4' }],
]

/**
 * A pinwheel that spins.
 */
export const LoaderPinwheel = createAnimatedIcon({ name: 'LoaderPinwheel', iconNode, ...ownMotion })
