import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2],
      origin: '19.5px 19.5px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(7deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 1px)',
          'translate(0.25px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
