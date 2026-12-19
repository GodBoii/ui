import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.2px, -1px)',
          'translate(-0.3px, 0.25px)',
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
          'rotate(-16deg)',
          'rotate(10.56deg)',
          'rotate(-5.28deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.05,
      duration: 0.7,
    },
    {
      parts: [4],
      origin: '11px 14px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(16deg)',
          'rotate(-10.56deg)',
          'rotate(5.28deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.05,
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '13px 9px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(7deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
  ],
}
