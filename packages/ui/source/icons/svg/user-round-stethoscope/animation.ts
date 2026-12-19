import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.7,
    },
    {
      parts: [3, 4],
      origin: '16.5px 13px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-8deg)',
          'rotate(5.28deg)',
          'rotate(-2.64deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.12,
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '21.5px 15.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
