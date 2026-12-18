import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/save-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v4' }],
  ['path', { d: 'M7 3v5h8V3' }],
  ['path', { d: 'M7 21v-7h4' }],
  ['path', { d: 'M15.55 18L17.3 19.75L20.8 16.25' }],
]

/**
 * Saved.
 */
export const SaveCheck = createAnimatedIcon({ name: 'SaveCheck', iconNode, ...ownMotion })
