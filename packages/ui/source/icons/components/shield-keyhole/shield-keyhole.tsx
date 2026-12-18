import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-keyhole/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M12 12v3.5' }],
  ['circle', { cx: 12, cy: 10, r: 2 }],
]

/**
 * A locked protection.
 */
export const ShieldKeyhole = createAnimatedIcon({ name: 'ShieldKeyhole', iconNode, ...ownMotion })
