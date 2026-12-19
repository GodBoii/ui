import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 4, r: 2 }],
  ['path', { d: 'M12 8v7' }],
  ['path', { d: 'M7 13l5-4 5 4' }],
  ['path', { d: 'M9 21l3-6 3 6' }],
]

/**
 * A person standing.
 */
export const Person = createAnimatedIcon({ name: 'Person', iconNode, ...ownMotion })
