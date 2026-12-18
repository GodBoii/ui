import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '10px 4px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.85)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '18.5px 16px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
