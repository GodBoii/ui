import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2],
      origin: '11.45px 11px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(14deg)',
          'rotate(-4deg)',
          'rotate(12deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1, 3],
      origin: '11.45px 11px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-14deg)',
          'rotate(4deg)',
          'rotate(-12deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
    {
      parts: [5, 6],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.5px)',
          'translate(0px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
