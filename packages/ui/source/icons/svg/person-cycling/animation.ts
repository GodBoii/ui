import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      duration: 0.9,
    },
    {
      parts: [0, 3, 4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.8px, -0.8px)',
          'translate(-0.2px, 0.2px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.05,
      duration: 0.6,
    },
  ],
}
