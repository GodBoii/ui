import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/metronome/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6l4 18H5z' }],
  ['path', { d: 'M12 17l4-11' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * A metronome.
 */
export const Metronome = createAnimatedIcon({ name: 'Metronome', iconNode, ...ownMotion })
