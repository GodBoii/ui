import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      duration: 0.6,
    },
    {
      parts: [8],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1px)',
          'translate(0px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
