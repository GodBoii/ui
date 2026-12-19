import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-rain-wind/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 15a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1-.5 7z' }],
  ['path', { d: 'M6 18.5h8' }],
  ['path', { d: 'M10 21.5h8' }],
]

/**
 * Rain and wind.
 */
export const CloudRainWind = createAnimatedIcon({ name: 'CloudRainWind', iconNode, ...ownMotion })
