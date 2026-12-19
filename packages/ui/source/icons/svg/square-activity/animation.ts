import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'scaleY(1)',
          'scaleY(1.35)',
          'scaleY(0.7)',
          'scaleY(1.2)',
          'scaleY(0.9)',
          'scaleY(1)',
        ],
      },
      duration: 0.85,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
