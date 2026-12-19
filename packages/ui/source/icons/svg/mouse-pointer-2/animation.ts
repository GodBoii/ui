import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, -1px)',
          'translate(0.25px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
  ],
}
