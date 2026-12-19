import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mirror-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 7 }],
  ['path', { d: 'M9 6l-2 2M13 5l-5 5' }],
  ['path', { d: 'M12 16v6' }],
  ['path', { d: 'M8 22h8' }],
]

/**
 * A round mirror.
 */
export const MirrorRound = createAnimatedIcon({ name: 'MirrorRound', iconNode, ...ownMotion })
