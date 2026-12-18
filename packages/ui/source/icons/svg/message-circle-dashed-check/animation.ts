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
      parts: [1, 3, 5],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [7],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.8px, 0.8px)',
          'translate(0.2px, -0.2px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [8],
      origin: '12px 12.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
