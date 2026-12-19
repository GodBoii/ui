import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [4],
      origin: '18px 18px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.72px, 0px)',
          'translate(0.18px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '18px 18px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.72px, 0px)',
          'translate(-0.18px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
