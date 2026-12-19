import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 3],
      origin: '6px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '18px 19px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [4],
      origin: '18px 16.5px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [5, 6],
      origin: '18px 6px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
