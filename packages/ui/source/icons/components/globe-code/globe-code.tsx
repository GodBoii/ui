import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a9 9 0 1 1 9-9' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9' }],
  ['path', { d: 'M12 21c-3-2.5-4-5.5-4-9s1-6.5 4-9' }],
  ['path', { d: 'M16.8 16.2L15 18L16.8 19.8' }],
  ['path', { d: 'M19.2 16.2L21 18L19.2 19.8' }],
]

/**
 * Code on the web.
 */
export const GlobeCode = createAnimatedIcon({ name: 'GlobeCode', iconNode, ...ownMotion })
