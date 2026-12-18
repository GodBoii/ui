import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bluetooth-connected/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.5 7.5l11 9L12 21V3l5.500 4.500-11 9' }],
  ['path', { d: 'M3 12h.01' }],
  ['path', { d: 'M21 12h.01' }],
]

/**
 * A Bluetooth device that is connected.
 */
export const BluetoothConnected = createAnimatedIcon({
  name: 'BluetoothConnected',
  iconNode,
  ...ownMotion,
})
