import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3, 4, 5],
      origin: '12px 17px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1px)',
          'translate(0px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
