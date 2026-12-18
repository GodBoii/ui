import { describe, expect, it } from 'vitest'

import {
  drawArea,
  drawLine,
} from '../../../../../source/components/content/chart/helpers/shapes.js'

const toY = (value: number) => 100 - value
// A gap in the middle, so each shape has two runs.
const points = [
  { x: 0, y: toY(10) },
  { x: 20, y: toY(40) },
  { x: 40, y: toY(25) },
  { x: 60, y: null },
  { x: 80, y: toY(55) },
  { x: 100, y: toY(30) },
]

describe('chart shapes', () => {
  it('joins the points of a line with straight segments', () => {
    expect(drawLine(points, 'linear')).toBe('M0,90L20,60L40,75M80,45L100,70')
    expect(drawArea(points, 100, 'linear')).toBe(
      'M0,90L20,60L40,75L40,100L20,100L0,100ZM80,45L100,70L100,100L80,100Z',
    )
  })

  it('smooths a line without overshooting its points', () => {
    expect(drawLine(points, 'monotone')).toBe(
      'M0,90C6.667,75,13.333,60,20,60C26.667,60,33.333,67.5,40,75M80,45L100,70',
    )
    expect(drawArea(points, 100, 'monotone')).toBe(
      'M0,90C6.667,75,13.333,60,20,60C26.667,60,33.333,67.5,40,75L40,100C33.333,100,26.667,100,20,100C13.333,100,6.667,100,0,100ZM80,45L100,70L100,100L80,100Z',
    )
  })

  it('steps halfway between two points', () => {
    expect(drawLine(points, 'step')).toBe(
      'M0,90L10,90L10,60L30,60L30,75L40,75M80,45L90,45L90,70L100,70',
    )
    expect(drawArea(points, 100, 'step')).toBe(
      'M0,90L10,90L10,60L30,60L30,75L40,75L40,100L30,100L30,100L10,100L10,100L0,100ZM80,45L90,45L90,70L100,70L100,100L90,100L90,100L80,100Z',
    )
  })

  it('closes a lone point and draws nothing without values', () => {
    expect(drawLine([{ x: 5, y: 97 }], 'monotone')).toBe('M5,97Z')
    expect(drawLine([], 'linear')).toBe('')
    expect(drawArea([{ x: 0, y: null }], 100, 'step')).toBe('')
  })
})
