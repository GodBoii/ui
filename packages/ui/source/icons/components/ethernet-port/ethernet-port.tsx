import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ethernet-port/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 5h16v11h-4v3H8v-3H4z' }],
  ['path', { d: 'M8 9v2M11 9v2M14 9v2M17 9v2' }],
]

/**
 * An ethernet port.
 */
export const EthernetPort = createAnimatedIcon({ name: 'EthernetPort', iconNode, ...ownMotion })
