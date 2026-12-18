import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notebook-tabs/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 14, height: 18, rx: 1 }],
  ['path', { d: 'M2 7h4M2 12h4M2 17h4' }],
  ['path', { d: 'M18 6h3v3h-3M18 11h3v3h-3' }],
]

/**
 * A notebook with tabs.
 */
export const NotebookTabs = createAnimatedIcon({ name: 'NotebookTabs', iconNode, ...ownMotion })
