import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-initial/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M14 5h7' }],
  ['path', { d: 'M14 10h7' }],
  ['path', { d: 'M3 15h18' }],
  ['path', { d: 'M3 20h18' }],
]

/**
 * Text with a large first letter.
 */
export const TextInitial = createAnimatedIcon({ name: 'TextInitial', iconNode, ...ownMotion })
