import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-moon-rain/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.4 17.4A3.2 3.2 0 0 1 6 11A4.4 4.4 0 0 1 14 10.2A2.96 2.96 0 0 1 14 17.4z' }],
  ['path', { d: 'M18.98 7.42A2.74 2.74 0 1 1 15.6 4.04A2.26 2.26 0 0 0 18.98 7.42z' }],
  ['path', { d: 'M7 19l-.5 2' }],
  ['path', { d: 'M11 19l-.5 2' }],
  ['path', { d: 'M15 19l-.5 2' }],
]

/**
 * Rain at night.
 */
export const CloudMoonRain = createAnimatedIcon({ name: 'CloudMoonRain', iconNode, ...ownMotion })
