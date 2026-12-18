import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/webhook-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 6, r: 3 }],
  ['circle', { cx: 6, cy: 17, r: 3 }],
  ['circle', { cx: 18, cy: 17, r: 3 }],
  ['path', { d: 'M10.5 8.5 7 14.5M9 17h6M13.5 8.5l3 6' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Webhook turned off.
 */
export const WebhookOff = createAnimatedIcon({ name: 'WebhookOff', iconNode, ...ownMotion })
