import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h7' }],
  ['path', { d: 'M3 18h6' }],
  ['path', { d: 'M18.2 17.2 21 20' }],
  ['circle', { cx: 16, cy: 15, r: 3 }],
]

/**
 * Searches text.
 */
export const TextSearch = createAnimatedIcon({ name: 'TextSearch', iconNode, ...ownMotion })
