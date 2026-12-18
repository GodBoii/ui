import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-gauge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 1 }],
  ['path', { d: 'M12 12l3.5-3.5' }],
]

/**
 * A dial in a circle.
 */
export const CircleGauge = createAnimatedIcon({ name: 'CircleGauge', iconNode, ...ownMotion })
