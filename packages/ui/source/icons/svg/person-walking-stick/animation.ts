import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.8px, -0.8px)',
          'translate(-0.2px, 0.2px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '11px 14px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-12deg)',
          'rotate(7.92deg)',
          'rotate(-3.96deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.1,
      duration: 0.7,
    },
    {
      parts: [4],
      origin: '11px 14px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(12deg)',
          'rotate(-7.92deg)',
          'rotate(3.96deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.1,
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '12px 9px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'],
      },
      delay: 0.05,
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '17px 21px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-6deg)', 'rotate(3deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
