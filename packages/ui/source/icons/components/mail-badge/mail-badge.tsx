import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-badge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 5H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-5' }],
  ['path', { d: 'm4 8 8 6 5-3.8' }],
  ['circle', { cx: 19.5, cy: 5.5, r: 2.5 }],
]

/**
 * Mail with a badge.
 */
export const MailBadge = createAnimatedIcon({ name: 'MailBadge', iconNode, ...ownMotion })
