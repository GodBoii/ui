import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '8.5px 15px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      duration: 0.45,
    },
    {
      parts: [4],
      origin: '12.5px 9px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.15,
      duration: 0.45,
    },
    {
      parts: [5],
      origin: '17.5px 12.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.45,
    },
  ],
}
