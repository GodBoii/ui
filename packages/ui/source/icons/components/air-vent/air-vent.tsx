import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/air-vent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M8 13c0 2-2 2-2 4s2 2 2 4' }],
  ['path', { d: 'M12 13c0 2-2 2-2 4s2 2 2 4' }],
  ['path', { d: 'M16 13c0 2-2 2-2 4s2 2 2 4' }],
]

/**
 * Air from a vent.
 */
export const AirVent = createAnimatedIcon({ name: 'AirVent', iconNode, ...ownMotion })
