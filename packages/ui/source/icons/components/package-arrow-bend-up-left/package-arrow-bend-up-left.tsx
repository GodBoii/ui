import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-arrow-bend-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V8l-2-4H6L4 8v11a1 1 0 0 0 1 1h7' }],
  ['path', { d: 'M4 8h16' }],
  ['path', { d: 'M12 4v4' }],
  ['path', { d: 'M16 14l-3 3 3 3' }],
  ['path', { d: 'M13 17h5a3 3 0 0 0 3-3v-1' }],
]

/**
 * Returns a package.
 */
export const PackageArrowBendUpLeft = createAnimatedIcon({
  name: 'PackageArrowBendUpLeft',
  iconNode,
  ...ownMotion,
})
