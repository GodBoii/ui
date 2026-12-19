import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-question-mark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M17 8.5A2 2 0 1 1 19.8 10.3C19.3 10.5 19 10.8 19 11.5' }],
  ['path', { d: 'M19 14L19.01 14' }],
]

/**
 * An unknown person.
 */
export const UserQuestionMark = createAnimatedIcon({
  name: 'UserQuestionMark',
  iconNode,
  ...ownMotion,
})
