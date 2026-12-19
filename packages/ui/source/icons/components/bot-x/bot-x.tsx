import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bot-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 8V4H8' }],
  ['path', { d: 'M20 13v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6' }],
  ['path', { d: 'M2 14h2' }],
  ['path', { d: 'M9 13v2' }],
  ['path', { d: 'M15 13v2' }],
  ['path', { d: 'M16.55 16.55L20.45 20.45' }],
  ['path', { d: 'M20.45 16.55L16.55 20.45' }],
]

/**
 * Stops an agent.
 */
export const BotX = createAnimatedIcon({ name: 'BotX', iconNode, ...ownMotion })
