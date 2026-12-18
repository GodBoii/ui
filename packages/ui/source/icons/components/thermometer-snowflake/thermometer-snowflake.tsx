import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/thermometer-snowflake/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z' }],
  ['path', { d: 'M10 9v8' }],
  ['path', { d: 'M18 3v8M15 5l6 4M21 5l-6 4' }],
]

/**
 * Cold.
 */
export const ThermometerSnowflake = createAnimatedIcon({
  name: 'ThermometerSnowflake',
  iconNode,
  ...ownMotion,
})
