import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mailbox/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 7h10a4 4 0 0 1 4 4v8H3v-8a4 4 0 0 1 4-4z' }],
  ['path', { d: 'M7 7a4 4 0 0 1 4 4v8' }],
  ['path', { d: 'M15 11V3h3v3h-3' }],
  ['path', { d: 'M7 21v-2' }],
]

/**
 * A mailbox.
 */
export const Mailbox = createAnimatedIcon({ name: 'Mailbox', iconNode, ...ownMotion })
