import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-sync/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z' }],
  ['path', { d: 'M15.04 13.12A3.04 3.04 0 0 0 9.72 11.41L8.96 12.36' }],
  ['path', { d: 'M8.96 10.46L8.96 12.36L10.86 12.36' }],
  ['path', { d: 'M8.96 13.88A3.04 3.04 0 0 0 14.28 15.59L15.04 14.64' }],
  ['path', { d: 'M15.04 16.54L15.04 14.64L13.14 14.64' }],
]

/**
 * Syncs with the cloud.
 */
export const CloudSync = createAnimatedIcon({ name: 'CloudSync', iconNode, ...ownMotion })
