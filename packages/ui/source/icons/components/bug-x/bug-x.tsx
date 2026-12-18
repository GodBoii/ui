import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bug-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 6.5, width: 7.5, height: 9, rx: 3.75 }],
  ['path', { d: 'M7.5 6.5L7.5 5.75A2.25 2.25 0 0 1 12 5.75L12 6.5' }],
  ['path', { d: 'M3 7.25L6 8.75M16.5 7.25L13.5 8.75' }],
  ['path', { d: 'M3 11L6 11M13.5 11L16.5 11' }],
  ['path', { d: 'M3.75 15.5L6.75 14M15.75 15.5L12.75 14' }],
  ['path', { d: 'M9.75 9.5L9.75 15.5' }],
  ['path', { d: 'M15.9 15.9L20.1 20.1' }],
  ['path', { d: 'M20.1 15.9L15.9 20.1' }],
]

/**
 * Removes a bug.
 */
export const BugX = createAnimatedIcon({ name: 'BugX', iconNode, ...ownMotion })
