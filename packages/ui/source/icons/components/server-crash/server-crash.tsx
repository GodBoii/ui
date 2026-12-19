import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/server-crash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 8, rx: 2 }],
  ['rect', { x: 3, y: 13, width: 18, height: 8, rx: 2 }],
  ['path', { d: 'M7 7h.01' }],
  ['path', { d: 'M7 17h.01' }],
  ['path', { d: 'M16 13l-2 4h3l-2 4' }],
]

/**
 * A server that crashed.
 */
export const ServerCrash = createAnimatedIcon({ name: 'ServerCrash', iconNode, ...ownMotion })
