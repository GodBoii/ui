import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 6px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-10deg)',
          'rotate(6.6deg)',
          'rotate(-3.3deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.1,
      duration: 0.7,
    },
    {
      parts: [2, 3],
      origin: '12px 11.5px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
