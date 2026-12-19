import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 10V8l-2-4H6L4 8v11a1 1 0 0 0 1 1h6' }],
  ['path', { d: 'M4 8h16' }],
  ['path', { d: 'M12 4v4' }],
  ['path', { d: 'M14 21l.5-2.5 5-5a1.4 1.4 0 0 1 2 2l-5 5z' }],
]

/**
 * Edits a package.
 */
export const PackagePen = createAnimatedIcon({ name: 'PackagePen', iconNode, ...ownMotion })
