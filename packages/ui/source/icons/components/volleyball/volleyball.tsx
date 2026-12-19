import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volleyball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 3c-2 4-2 8 0 9' }],
  ['path', { d: 'M12 12c4 0 7 2 9 4' }],
  ['path', { d: 'M12 12c-3 2-7 3-9 2' }],
]

/**
 * A volleyball.
 */
export const Volleyball = createAnimatedIcon({ name: 'Volleyball', iconNode, ...ownMotion })
