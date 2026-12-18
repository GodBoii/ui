import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/solar-panel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 15L6 4h12l3 11z' }],
  ['path', { d: 'M4.5 9.5h15' }],
  ['path', { d: 'M10 4l-1 11M14 4l1 11' }],
  ['path', { d: 'M12 15v6' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * A solar panel.
 */
export const SolarPanel = createAnimatedIcon({ name: 'SolarPanel', iconNode, ...ownMotion })
