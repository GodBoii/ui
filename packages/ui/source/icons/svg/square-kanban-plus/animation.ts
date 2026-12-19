import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '8px 7px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 7px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '16px 7px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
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
    {
      parts: [4, 5],
      origin: '18px 18px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
