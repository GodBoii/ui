import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-question-mark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M16 14.5A2 2 0 1 1 18.8 16.3C18.3 16.5 18 16.8 18 17.5' }],
  ['path', { d: 'M18 20L18.01 20' }],
]

/**
 * An unknown person.
 */
export const UserRoundQuestionMark = createAnimatedIcon({
  name: 'UserRoundQuestionMark',
  iconNode,
  ...ownMotion,
})
