import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 20px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 9px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(5deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 9px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-5deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
