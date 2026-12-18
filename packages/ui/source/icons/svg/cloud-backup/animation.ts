import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 13px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1, 2],
      origin: '12px 13.5px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-25deg)', 'rotate(12.5deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 13.5px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      delay: 0.12,
      duration: 0.8,
    },
  ],
}
