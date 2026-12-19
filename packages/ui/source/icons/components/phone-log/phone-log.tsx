import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/phone-log/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M4 3h3l2 4-2 1a8 8 0 0 0 4 4l1-2 4 2v3a2 2 0 0 1-2 2A13 13 0 0 1 2 5a2 2 0 0 1 2-2z' },
  ],
  ['path', { d: 'M15 3h6M15 7h6M15 11h3' }],
]

/**
 * A call log.
 */
export const PhoneLog = createAnimatedIcon({ name: 'PhoneLog', iconNode, ...ownMotion })
