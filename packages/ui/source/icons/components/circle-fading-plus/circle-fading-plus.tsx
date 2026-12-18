import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-fading-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3a9 9 0 0 1 0 18' }],
  ['path', { d: 'M10.75 20.91A9 9 0 0 1 6.58 19.19' }],
  ['path', { d: 'M4.81 17.42A9 9 0 0 1 3.09 13.25' }],
  ['path', { d: 'M3.09 10.75A9 9 0 0 1 4.81 6.58' }],
  ['path', { d: 'M6.58 4.81A9 9 0 0 1 10.75 3.09' }],
  ['path', { d: 'M12 8v8' }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Adds while it loads.
 */
export const CircleFadingPlus = createAnimatedIcon({
  name: 'CircleFadingPlus',
  iconNode,
  ...ownMotion,
})
