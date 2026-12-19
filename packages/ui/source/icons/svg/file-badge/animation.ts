import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 13px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 15.5px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-10deg)',
          'rotate(6.6deg)',
          'rotate(-3.3deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.2,
      duration: 0.7,
    },
  ],
}
