import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bot-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 8V4H8' }],
  ['path', { d: 'M20 13v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6' }],
  ['path', { d: 'M2 14h2' }],
  ['path', { d: 'M9 13v2' }],
  ['path', { d: 'M15 13v2' }],
  ['path', { d: 'M18.5 15.9L18.5 21.1' }],
  ['path', { d: 'M15.9 18.5L21.1 18.5' }],
]

/**
 * Adds an agent.
 */
export const BotPlus = createAnimatedIcon({ name: 'BotPlus', iconNode, ...ownMotion })
