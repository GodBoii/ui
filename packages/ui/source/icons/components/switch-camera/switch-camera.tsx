import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/switch-camera/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z' },
  ],
  ['path', { d: 'M9 13a3 3 0 0 1 5-2l1 1M15 13a3 3 0 0 1-5 2l-1-1' }],
  ['path', { d: 'M15 10v2h-2M9 16v-2h2' }],
]

/**
 * Switches the camera.
 */
export const SwitchCamera = createAnimatedIcon({ name: 'SwitchCamera', iconNode, ...ownMotion })
