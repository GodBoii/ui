import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M12 12.5L12 10.7M12 16.5L12 18.3M10 14.5L8.2 14.5M14 14.5L15.8 14.5' }],
  ['circle', { cx: 12, cy: 14.5, r: 2 }],
]

/**
 * File settings.
 */
export const FileCog = createAnimatedIcon({ name: 'FileCog', iconNode, ...ownMotion })
