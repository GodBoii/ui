import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 11px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.38px, 0px)',
          'translate(-0.34px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.45,
    },
    {
      parts: [1],
      origin: '12px 11px',
      keyframes: {
        opacity: [1, 0.15, 1],
      },
      delay: 0.3,
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
