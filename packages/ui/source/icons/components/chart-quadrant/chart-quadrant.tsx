import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-quadrant/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M7 7h.01' }],
  ['path', { d: 'M17 8h.01' }],
  ['path', { d: 'M8 17h.01' }],
  ['path', { d: 'M16.5 16.5h.01' }],
]

/**
 * Points in four quadrants.
 */
export const ChartQuadrant = createAnimatedIcon({ name: 'ChartQuadrant', iconNode, ...ownMotion })
