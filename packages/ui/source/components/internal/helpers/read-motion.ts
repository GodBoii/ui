import { readDuration } from './read-duration.js'

/** Reads a duration and an easing from the motion tokens, so the motion follows the theme. */
export function readMotion(
  element: HTMLElement,
  durationToken: string,
  easingToken: string,
): { duration: number; easing: string } {
  const style = getComputedStyle(element)

  return {
    duration: readDuration(style.getPropertyValue(durationToken)) ?? 0,
    easing: style.getPropertyValue(easingToken).trim() || 'ease',
  }
}
