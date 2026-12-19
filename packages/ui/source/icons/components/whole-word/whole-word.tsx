import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/whole-word/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 14l3-7 3 7M4 12h4' }],
  ['path', { d: 'M17.5 7v7.5' }],
  ['path', { d: 'M2 18v2h20v-2' }],
  ['circle', { cx: 15, cy: 12, r: 2.5 }],
]

/**
 * Matches whole words.
 */
export const WholeWord = createAnimatedIcon({ name: 'WholeWord', iconNode, ...ownMotion })
