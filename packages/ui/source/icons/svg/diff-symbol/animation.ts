import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
