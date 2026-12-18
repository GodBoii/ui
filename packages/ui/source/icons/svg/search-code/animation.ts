import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '11px 11px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '11px 11px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.66px, 0px)',
          'translate(0.17px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '11px 11px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.66px, 0px)',
          'translate(-0.17px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
