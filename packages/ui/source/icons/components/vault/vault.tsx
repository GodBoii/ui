import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vault/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M12 8v1M12 15v1M8 12h1M15 12h1' }],
  ['path', { d: 'M7 21v1M17 21v1' }],
]

/**
 * A vault.
 */
export const Vault = createAnimatedIcon({ name: 'Vault', iconNode, ...ownMotion })
