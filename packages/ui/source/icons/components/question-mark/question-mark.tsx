import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/question-mark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 8a4 4 0 1 1 5.5 3.7c-.9.4-1.5 1.2-1.5 2.3v1' }],
  ['path', { d: 'M12 20h.01' }],
]

/**
 * A question mark.
 */
export const QuestionMark = createAnimatedIcon({ name: 'QuestionMark', iconNode, ...ownMotion })
