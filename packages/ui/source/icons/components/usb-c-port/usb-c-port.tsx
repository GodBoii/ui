import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/usb-c-port/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 20, height: 8, rx: 4 }],
  ['path', { d: 'M7 12h10' }],
]

/**
 * A USB-C port.
 */
export const UsbCPort = createAnimatedIcon({ name: 'UsbCPort', iconNode, ...ownMotion })
