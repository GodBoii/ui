import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1, 2],
      origin: '12.5px 9px',
      keyframes: {
        transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '12.5px 14px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
