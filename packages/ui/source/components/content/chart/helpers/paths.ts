import type { ChartCurve } from '../types.js'

import { drawArea, drawLine, type ShapePoint } from './shapes.js'

export interface ChartPoint {
  readonly value: number | null
  readonly x: number
}

function toShape(points: readonly ChartPoint[], toY: (value: number) => number): ShapePoint[] {
  return points.map(({ value, x }) => ({ x, y: value === null ? null : toY(value) }))
}

/** The path of a line through the points, with a gap wherever a point has no value. */
export function buildLinePath(
  points: readonly ChartPoint[],
  toY: (value: number) => number,
  curve: ChartCurve,
): string {
  return drawLine(toShape(points, toY), curve)
}

/** The path of the region between a line through the points and a baseline. */
export function buildAreaPath(
  points: readonly ChartPoint[],
  toY: (value: number) => number,
  baseline: number,
  curve: ChartCurve,
): string {
  return drawArea(toShape(points, toY), baseline, curve)
}

/** The outline of a bar whose free end is rounded, growing up from the baseline or down from it. */
export function buildBarPath(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  grows: 'up' | 'down',
): string {
  const r = Math.max(0, Math.min(radius, width / 2, height))
  const right = x + width
  const bottom = y + height

  if (grows === 'up') {
    return `M${String(x)} ${String(bottom)}V${String(y + r)}A${String(r)} ${String(r)} 0 0 1 ${String(x + r)} ${String(y)}H${String(right - r)}A${String(r)} ${String(r)} 0 0 1 ${String(right)} ${String(y + r)}V${String(bottom)}Z`
  }

  return `M${String(x)} ${String(y)}V${String(bottom - r)}A${String(r)} ${String(r)} 0 0 0 ${String(x + r)} ${String(bottom)}H${String(right - r)}A${String(r)} ${String(r)} 0 0 0 ${String(right)} ${String(bottom - r)}V${String(y)}Z`
}
