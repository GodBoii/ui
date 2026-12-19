import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hdmi-port/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h18v6l-3 3H6l-3-3z' }],
  ['path', { d: 'M8 11h8' }],
]

/**
 * An HDMI port.
 */
export const HdmiPort = createAnimatedIcon({ name: 'HdmiPort', iconNode, ...ownMotion })
