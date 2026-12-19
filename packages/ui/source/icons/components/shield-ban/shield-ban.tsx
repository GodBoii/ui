import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-ban/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M9.5 9l5 5' }],
  ['circle', { cx: 12, cy: 11.5, r: 3.5 }],
]

/**
 * Blocked by protection.
 */
export const ShieldBan = createAnimatedIcon({ name: 'ShieldBan', iconNode, ...ownMotion })
