import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/link-broken/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 14a4 4 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1.5 1.5' }],
  ['path', { d: 'M14 10a4 4 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1.5-1.5' }],
  ['path', { d: 'M3 8h2M8 3v2M21 16h-2M16 21v-2' }],
]

/**
 * A broken link.
 */
export const LinkBroken = createAnimatedIcon({ name: 'LinkBroken', iconNode, ...ownMotion })
