import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2],
      origin: '12px 7px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1, 3],
      origin: '12px 17px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [4, 5],
      origin: '15px 17px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
