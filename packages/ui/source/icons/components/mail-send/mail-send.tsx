import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-send/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 5, width: 15, height: 13, rx: 3 }],
  ['path', { d: 'M8 8l7 5 6-5' }],
  ['path', { d: 'M2 9h3M1 13h4M2 17h3' }],
]

/**
 * Sends mail.
 */
export const MailSend = createAnimatedIcon({ name: 'MailSend', iconNode, ...ownMotion })
