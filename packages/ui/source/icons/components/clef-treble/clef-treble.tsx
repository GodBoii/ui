import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clef-treble/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 22c-2 0-3-1-3-2s1-2 2-1 1 2-1 2' }],
  ['path', { d: 'M12 21L10 4a2 2 0 0 1 4-1c0 3-7 6-7 11a5 5 0 0 0 10 0 3 3 0 0 0-6 0' }],
]

/**
 * A treble clef.
 */
export const ClefTreble = createAnimatedIcon({ name: 'ClefTreble', iconNode, ...ownMotion })
