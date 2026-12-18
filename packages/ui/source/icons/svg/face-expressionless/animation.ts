import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '12px 10px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 15px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
