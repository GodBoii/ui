import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scroll-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M8 21h11a2 2 0 0 0 2-2v-1H10v1a2 2 0 0 1-4 0V5a2 2 0 0 0-2-2h12a2 2 0 0 1 2 2v13' },
  ],
  ['path', { d: 'M4 3a2 2 0 0 0-2 2v2h4' }],
  ['path', { d: 'M10 8h5M10 12h5' }],
]

/**
 * A scroll with text.
 */
export const ScrollText = createAnimatedIcon({ name: 'ScrollText', iconNode, ...ownMotion })
