import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-of-contents/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h14' }],
  ['path', { d: 'M7 12h10' }],
  ['path', { d: 'M3 18h14' }],
  ['path', { d: 'M21 6h.01' }],
  ['path', { d: 'M21 12h.01' }],
  ['path', { d: 'M21 18h.01' }],
]

/**
 * The contents of a document.
 */
export const ListOfContents = createAnimatedIcon({ name: 'ListOfContents', iconNode, ...ownMotion })
