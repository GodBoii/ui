import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/georgian-lari/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 18a7 7 0 1 1 0-12' }],
  ['path', { d: 'M10 3v9M14 3v9' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * The Georgian lari.
 */
export const GeorgianLari = createAnimatedIcon({ name: 'GeorgianLari', iconNode, ...ownMotion })
