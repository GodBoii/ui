import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sixteenth-notes/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 18, r: 3 }],
  ['circle', { cx: 17, cy: 16, r: 3 }],
  ['path', { d: 'M9 18V5l11-2v13' }],
  ['path', { d: 'M9 9l11-2' }],
  ['path', { d: 'M9 13l11-2' }],
]

/**
 * Sixteenth notes.
 */
export const SixteenthNotes = createAnimatedIcon({ name: 'SixteenthNotes', iconNode, ...ownMotion })
