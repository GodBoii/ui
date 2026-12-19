import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/form-fields/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 5, rx: 1.5 }],
  ['rect', { x: 3, y: 11, width: 18, height: 5, rx: 1.5 }],
  ['path', { d: 'M3 20h7' }],
  ['path', { d: 'M16 20h5' }],
]

/**
 * A form.
 */
export const FormFields = createAnimatedIcon({ name: 'FormFields', iconNode, ...ownMotion })
