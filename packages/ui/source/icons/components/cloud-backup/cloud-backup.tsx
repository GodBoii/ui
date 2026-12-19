import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-backup/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z' }],
  ['path', { d: 'M8.8 13.5A3.2 3.2 0 1 0 9.8 11.18' }],
  ['path', { d: 'M8.8 10.3L8.8 12.1L10.6 12.1' }],
  ['path', { d: 'M12 12v1.5l1 .7' }],
]

/**
 * A backup in the cloud.
 */
export const CloudBackup = createAnimatedIcon({ name: 'CloudBackup', iconNode, ...ownMotion })
