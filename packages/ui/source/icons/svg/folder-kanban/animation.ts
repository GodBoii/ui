import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '8px 10px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 10px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      delay: 0.22,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '16px 10px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      delay: 0.32,
      duration: 0.6,
    },
  ],
}
