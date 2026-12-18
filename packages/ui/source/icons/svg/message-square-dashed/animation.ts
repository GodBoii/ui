import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2, 4, 6],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      duration: 0.6,
    },
    {
      parts: [1, 3, 5, 7],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
