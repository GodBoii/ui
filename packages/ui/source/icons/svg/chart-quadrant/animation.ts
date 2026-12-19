import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '7px 7px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '17px 8px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.45,
    },
    {
      parts: [4],
      origin: '8px 17px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.24,
      duration: 0.45,
    },
    {
      parts: [5],
      origin: '16.5px 16.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.36,
      duration: 0.45,
    },
  ],
}
