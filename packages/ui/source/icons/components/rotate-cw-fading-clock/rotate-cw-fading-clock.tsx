import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-cw-fading-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 12a8 8 0 0 1-8 8' }],
  ['path', { d: 'M10.61 19.88A8 8 0 0 1 7.41 18.55' }],
  ['path', { d: 'M5.45 16.59A8 8 0 0 1 4.12 13.39' }],
  ['path', { d: 'M4.12 10.61A8 8 0 0 1 5.45 7.41' }],
  ['path', { d: 'M8 4.9A8 8 0 0 1 17.5 6.2' }],
  ['path', { d: 'M20 4v4.5h-4.5' }],
  ['path', { d: 'M12 8v4l2.5 1.5' }],
]

/**
 * Time moving forward, still in progress.
 */
export const RotateCwFadingClock = createAnimatedIcon({
  name: 'RotateCwFadingClock',
  iconNode,
  ...ownMotion,
})
