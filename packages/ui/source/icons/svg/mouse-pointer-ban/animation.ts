import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '5px 3px',
      keyframes: {
        transform: [
          'translate(0px, 0px) scale(1)',
          'translate(-1px, -1px) scale(0.8)',
          'translate(0px, 0px) scale(1.08)',
          'translate(0px, 0px) scale(1)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '18px 18px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(15deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
