import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-dashed-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4A8.5 8.5 0 0 1 15.59 4.8' }],
  ['path', { d: 'M18.01 6.49A8.5 8.5 0 0 1 19.99 9.59' }],
  ['path', { d: 'M20.5 12.5A8.5 8.5 0 0 1 19.7 16.09' }],
  ['path', { d: 'M18.01 18.51A8.5 8.5 0 0 1 14.91 20.49' }],
  ['path', { d: 'M12 21A8.5 8.5 0 0 1 8.41 20.2' }],
  ['path', { d: 'M5.99 18.51A8.5 8.5 0 0 1 4.01 15.41' }],
  ['path', { d: 'M3.5 12.5A8.5 8.5 0 0 1 4.3 8.91' }],
  ['path', { d: 'M7.5 19.7 3 21l1.5-4' }],
  ['path', { d: 'M9.38 12.5L11.25 14.38L15 10.62' }],
]

/**
 * A message that is being sent.
 */
export const MessageCircleDashedCheck = createAnimatedIcon({
  name: 'MessageCircleDashedCheck',
  iconNode,
  ...ownMotion,
})
