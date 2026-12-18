import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-height/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 4, r: 2 }],
  ['path', { d: 'M7 8v7' }],
  ['path', { d: 'M3 13l4-4 4 4' }],
  ['path', { d: 'M4.5 21l2.5-6 2.5 6' }],
  ['path', { d: 'M17 4h4' }],
  ['path', { d: 'M19 8h2' }],
  ['path', { d: 'M17 12h4' }],
  ['path', { d: 'M19 16h2' }],
  ['path', { d: 'M17 20h4' }],
]

/**
 * How tall a person is.
 */
export const PersonHeight = createAnimatedIcon({ name: 'PersonHeight', iconNode, ...ownMotion })
