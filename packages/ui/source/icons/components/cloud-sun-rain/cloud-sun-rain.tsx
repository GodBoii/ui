import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-sun-rain/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.4 17.4A3.2 3.2 0 0 1 6 11A4.4 4.4 0 0 1 14 10.2A2.96 2.96 0 0 1 14 17.4z' }],
  [
    'path',
    {
      d: 'M16 3.32L16 2.36M19.68 7L20.64 7M13.4 4.4L12.72 3.72M18.6 4.4L19.28 3.72M18.6 9.6L19.28 10.28',
    },
  ],
  ['path', { d: 'M7 19l-.5 2' }],
  ['path', { d: 'M11 19l-.5 2' }],
  ['path', { d: 'M15 19l-.5 2' }],
  ['circle', { cx: 16, cy: 7, r: 1.6 }],
]

/**
 * Sun and rain.
 */
export const CloudSunRain = createAnimatedIcon({ name: 'CloudSunRain', iconNode, ...ownMotion })
