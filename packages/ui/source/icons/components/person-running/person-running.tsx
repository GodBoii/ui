import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-running/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 15, cy: 4, r: 2 }],
  ['path', { d: 'M14 8l-3 6' }],
  ['path', { d: 'M7 10l3-2h4l2 3h3' }],
  ['path', { d: 'M11 14l3 3v4' }],
  ['path', { d: 'M11 14l-2 3H5' }],
]

/**
 * A person running.
 */
export const PersonRunning = createAnimatedIcon({ name: 'PersonRunning', iconNode, ...ownMotion })
