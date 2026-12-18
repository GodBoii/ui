import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-question-mark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V8l-2-4H6L4 8v11a1 1 0 0 0 1 1h7' }],
  ['path', { d: 'M4 8h16' }],
  ['path', { d: 'M12 4v4' }],
  ['path', { d: 'M15 14a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .7-1 1.2' }],
  ['path', { d: 'M17.5 21h.01' }],
]

/**
 * A package of unknown state.
 */
export const PackageQuestionMark = createAnimatedIcon({
  name: 'PackageQuestionMark',
  iconNode,
  ...ownMotion,
})
