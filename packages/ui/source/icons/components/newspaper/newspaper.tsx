import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/newspaper/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h14v14a2 2 0 0 0 2 2H5a2 2 0 0 1-2-2V8h2' }],
  ['path', { d: 'M18 8h3v10a2 2 0 0 1-2 2' }],
  ['path', { d: 'M8 8h6M8 12h6M8 16h4' }],
]

/**
 * A newspaper.
 */
export const Newspaper = createAnimatedIcon({ name: 'Newspaper', iconNode, ...ownMotion })
