import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/face-expressionless/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 10h2' }],
  ['path', { d: 'M14 10h2' }],
  ['path', { d: 'M8 15h8' }],
]

/**
 * A face with no expression.
 */
export const FaceExpressionless = createAnimatedIcon({
  name: 'FaceExpressionless',
  iconNode,
  ...ownMotion,
})
