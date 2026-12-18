import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hard-drive-upload/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 10V3' }],
  ['path', { d: 'M9 6l3-3 3 3' }],
  ['path', { d: 'M7 16.5h.01' }],
  ['path', { d: 'M11 16.5h.01' }],
  ['rect', { x: 3, y: 13, width: 18, height: 7, rx: 2 }],
]

/**
 * Uploads from a drive.
 */
export const HardDriveUpload = createAnimatedIcon({
  name: 'HardDriveUpload',
  iconNode,
  ...ownMotion,
})
