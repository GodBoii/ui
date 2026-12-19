import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fingerprint-pattern/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3a9 9 0 0 1 9 9v2' }],
  ['path', { d: 'M5 6a9 9 0 0 0-2 6v3' }],
  ['path', { d: 'M12 7a5 5 0 0 1 5 5v3c0 3-1 5-3 7' }],
  ['path', { d: 'M7 12a5 5 0 0 1 2-4' }],
  ['path', { d: 'M7 12v2c0 3 1 5 3 7' }],
  ['path', { d: 'M12 11v3c0 2 .5 4 2 6' }],
]

/**
 * A fingerprint.
 */
export const FingerprintPattern = createAnimatedIcon({
  name: 'FingerprintPattern',
  iconNode,
  ...ownMotion,
})
