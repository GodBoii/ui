import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-zero/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 20h.01' }]]

/**
 * No wireless signal.
 */
export const WifiZero = createAnimatedIcon({ name: 'WifiZero', iconNode, ...ownMotion })
