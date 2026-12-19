import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-text-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M9 14.5h3' }],
  ['path', { d: 'M9 17.5h6' }],
  [
    'path',
    {
      d: 'M15.5 8.8C15.65 10.3 16.7 11.35 18.2 11.5C16.7 11.65 15.65 12.7 15.5 14.2C15.35 12.7 14.3 11.65 12.8 11.5C14.3 11.35 15.35 10.3 15.5 8.8z',
    },
  ],
]

/**
 * A generated document.
 */
export const FileTextSparkles = createAnimatedIcon({
  name: 'FileTextSparkles',
  iconNode,
  ...ownMotion,
})
