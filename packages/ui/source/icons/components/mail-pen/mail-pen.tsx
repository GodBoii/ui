import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V8a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h7' }],
  ['path', { d: 'm4 8 8 6 8-6' }],
  ['path', { d: 'M14 21L14.5 18.5L19.5 13.5A1.4 1.4 0 0 1 21.5 15.5L16.5 20.5z' }],
]

/**
 * Writes mail.
 */
export const MailPen = createAnimatedIcon({ name: 'MailPen', iconNode, ...ownMotion })
