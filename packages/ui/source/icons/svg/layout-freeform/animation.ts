import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '7px 6px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      duration: 0.55,
    },
    {
      parts: [1],
      origin: '18px 7.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.08,
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '7.5px 17px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.16,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '17.5px 17.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.24,
      duration: 0.55,
    },
  ],
}
