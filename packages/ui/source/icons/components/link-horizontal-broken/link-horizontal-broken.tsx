import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/link-horizontal-broken/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 8H7a4 4 0 0 0 0 8h2' }],
  ['path', { d: 'M15 8h2a4 4 0 0 1 0 8h-2' }],
  ['path', { d: 'M8 12h2M14 12h2' }],
  ['path', { d: 'M12 4v2M12 18v2' }],
]

/**
 * A broken link.
 */
export const LinkHorizontalBroken = createAnimatedIcon({
  name: 'LinkHorizontalBroken',
  iconNode,
  ...ownMotion,
})
