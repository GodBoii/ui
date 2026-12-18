import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eighth-note/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 18, r: 3 }],
  ['path', { d: 'M12 18V3c2 2 6 3 6 7' }],
]

/**
 * An eighth note.
 */
export const EighthNote = createAnimatedIcon({ name: 'EighthNote', iconNode, ...ownMotion })
