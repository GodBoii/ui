import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.7)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-20deg)', 'rotate(10deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
