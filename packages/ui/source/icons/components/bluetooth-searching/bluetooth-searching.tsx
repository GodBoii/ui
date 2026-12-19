import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bluetooth-searching/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.5 7.5l11 9L12 21V3l5.500 4.500-11 9' }],
  ['path', { d: 'M19.5 9a4 4 0 0 1 0 6' }],
  ['path', { d: 'M21.5 7a7 7 0 0 1 0 10' }],
]

/**
 * Looks for Bluetooth devices.
 */
export const BluetoothSearching = createAnimatedIcon({
  name: 'BluetoothSearching',
  iconNode,
  ...ownMotion,
})
