import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(12deg)', 'rotate(-6deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.85)', 'scaleY(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
