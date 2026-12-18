import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '10px 16.5px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      duration: 0.9,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, 0px)',
          'translate(-0.25px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.05,
      duration: 0.6,
    },
  ],
}
