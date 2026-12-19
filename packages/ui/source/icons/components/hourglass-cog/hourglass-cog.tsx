import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hourglass-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 18, cy: 18, r: 1.6 }],
  ['path', { d: 'M18 16.4L18 14.96M18 19.6L18 21.04M16.4 18L14.96 18M19.6 18L21.04 18' }],
  ['path', { d: 'M6 3h12' }],
  ['path', { d: 'M6 21h5' }],
  ['path', { d: 'M7 3v3c0 3 5 4 5 6s-5 3-5 6v3' }],
  ['path', { d: 'M17 3v3c0 3-4 4-4.5 5.5' }],
]

/**
 * Waits for settings.
 */
export const HourglassCog = createAnimatedIcon({ name: 'HourglassCog', iconNode, ...ownMotion })
