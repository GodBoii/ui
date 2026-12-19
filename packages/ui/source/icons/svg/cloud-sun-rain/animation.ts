import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '10px 13px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1, 5],
      origin: '17px 7px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2, 4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.3px, 1px)',
          'translate(0.07px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.3px, 1px)',
          'translate(0.07px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
