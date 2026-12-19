import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-database/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  [
    'path',
    {
      d: 'M8.8 12.1C8.8 11.42 10.24 10.9 12 10.9C13.76 10.9 15.2 11.42 15.2 12.1C15.2 12.78 13.76 13.3 12 13.3C10.24 13.3 8.8 12.78 8.8 12.1',
    },
  ],
  [
    'path',
    {
      d: 'M8.8 12.1L8.8 16.9C8.8 17.58 10.24 18.1 12 18.1C13.76 18.1 15.2 17.58 15.2 16.9L15.2 12.1',
    },
  ],
  ['path', { d: 'M8.8 14.5C8.8 15.18 10.24 15.7 12 15.7C13.76 15.7 15.2 15.18 15.2 14.5' }],
]

/**
 * A database file.
 */
export const FileDatabase = createAnimatedIcon({ name: 'FileDatabase', iconNode, ...ownMotion })
