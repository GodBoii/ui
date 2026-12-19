import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-braces-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  [
    'path',
    {
      d: 'M16.55 14.67L16.24 14.67A0.63 0.63 0 0 0 15.61 15.29L15.61 16.87L14.98 17.5L15.61 18.13L15.61 19.7A0.63 0.63 0 0 0 16.24 20.34L16.55 20.34',
    },
  ],
  [
    'path',
    {
      d: 'M18.45 14.67L18.76 14.67A0.63 0.63 0 0 1 19.39 15.29L19.39 16.87L20.02 17.5L19.39 18.13L19.39 19.7A0.63 0.63 0 0 1 18.76 20.34L18.45 20.34',
    },
  ],
]

/**
 * A data file.
 */
export const FileBracesCorner = createAnimatedIcon({
  name: 'FileBracesCorner',
  iconNode,
  ...ownMotion,
})
