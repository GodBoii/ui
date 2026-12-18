import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 8px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-10deg)',
          'rotate(6.6deg)',
          'rotate(-3.3deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [3, 4],
      origin: '12px 14px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [5],
      origin: '18.5px 18.5px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
