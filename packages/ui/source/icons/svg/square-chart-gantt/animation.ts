import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '7px 8px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '10px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '8px 16px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
