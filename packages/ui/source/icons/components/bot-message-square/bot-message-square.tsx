import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bot-message-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-5 4V7a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M12 6V3H9' }],
  ['path', { d: 'M9 10.5v2' }],
  ['path', { d: 'M15 10.5v2' }],
]

/**
 * A message from an agent.
 */
export const BotMessageSquare = createAnimatedIcon({
  name: 'BotMessageSquare',
  iconNode,
  ...ownMotion,
})
