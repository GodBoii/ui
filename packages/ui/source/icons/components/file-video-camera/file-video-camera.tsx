import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-video-camera/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M13 14.5l3-1.5v4l-3-1.5' }],
  ['rect', { x: 8, y: 13, width: 5, height: 4, rx: 1 }],
]

/**
 * A video file.
 */
export const FileVideoCamera = createAnimatedIcon({
  name: 'FileVideoCamera',
  iconNode,
  ...ownMotion,
})
