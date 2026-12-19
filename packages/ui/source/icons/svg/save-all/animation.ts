import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2],
      origin: '13.5px 13.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 1px)',
          'translate(0.25px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
