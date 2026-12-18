import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/feather/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 4c-6 0-12 4-14 12l-2 4' }],
  ['path', { d: 'M20 4c0 8-6 13-14 12' }],
  ['path', { d: 'M16 9l-8 3' }],
]

/**
 * A feather.
 */
export const Feather = createAnimatedIcon({ name: 'Feather', iconNode, ...ownMotion })
