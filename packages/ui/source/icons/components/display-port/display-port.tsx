import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/display-port/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7h16v8l-3 3H4z' }],
  ['path', { d: 'M8 11h8' }],
]

/**
 * A DisplayPort socket.
 */
export const DisplayPort = createAnimatedIcon({ name: 'DisplayPort', iconNode, ...ownMotion })
