import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 9.25px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '10.35px 9.25px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '13.65px 9.25px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      delay: 0.25,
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
