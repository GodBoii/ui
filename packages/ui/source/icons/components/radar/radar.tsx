import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radar/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['path', { d: 'M12 12l6-6' }],
  ['path', { d: 'M12 12h.01' }],
]

/**
 * A radar.
 */
export const Radar = createAnimatedIcon({ name: 'Radar', iconNode, ...ownMotion })
