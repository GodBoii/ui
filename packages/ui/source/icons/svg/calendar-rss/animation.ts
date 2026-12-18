import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.8px)',
          'translate(0px, 0.45px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.45,
    },
    {
      parts: [4, 5],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [6],
      origin: '12.5px 19.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
