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
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -0.8px)',
          'translate(0px, 0.2px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '15px 7px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
