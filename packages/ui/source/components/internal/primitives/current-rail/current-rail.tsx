'use client'

import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { type ReactElement, type RefObject, useEffect, useRef, useState } from 'react'

import { durationFast, springHighlight } from '../../../../styles/motion.js'
import { measureTarget } from '../../../effects/highlight/use-animated-highlight.js'
import { classNames } from '../../helpers/class-names.js'

import './current-rail.css'

/** The groups that draw a guide line, which the marker rests on. */
const railSelector = '.m4x-tree__group-content, .m4x-sidebar__submenu-content'

/** Where the marker rests: on the guide line that leads to the row, at the height of the row. */
interface RailPosition {
  left: number
  top: number
  height: number
}

function measurePosition(
  container: HTMLElement,
  row: HTMLElement,
  barWidth: number,
): RailPosition | null {
  const bounds = measureTarget(container, row)
  if (!bounds) {
    return null
  }

  const inset = Number.parseFloat(getComputedStyle(row).paddingBlockStart) || 0
  const rail = row.parentElement?.closest<HTMLElement>(railSelector)
  const railBounds = rail ? measureTarget(container, rail) : null
  const line = rail ? Number.parseFloat(getComputedStyle(rail).borderInlineStartWidth) || 1 : 0

  return {
    left: railBounds ? railBounds.left + line / 2 - barWidth / 2 : bounds.left,
    top: bounds.top + inset,
    height: Math.max(bounds.height - inset * 2, 0),
  }
}

function samePosition(first: RailPosition | null, second: RailPosition | null): boolean {
  if (first === null || second === null) {
    return first === second
  }

  return first.left === second.left && first.top === second.top && first.height === second.height
}

export interface CurrentRailProps {
  /** Finds the current row among those of the container. */
  selector: string
  /** Gives the row to mark instead, such as the trigger of the closed group that hides it. */
  resolve?: ((row: HTMLElement) => HTMLElement) | undefined
  className?: string | undefined
  /** Renders one marker for every matched row instead of only the first. */
  multiple?: boolean | undefined
  /** Container that holds the rows. Defaults to the marker's parent element. */
  containerRef?: RefObject<HTMLElement | null> | undefined
  /** Hides the markers without removing them, such as while a row is being dragged. */
  paused?: boolean | undefined
}

interface CurrentRailMarkerProps {
  paused: boolean
  target: HTMLElement
  version: number
  className?: string | undefined
}

function CurrentRailMarker({
  className,
  paused,
  target,
  version,
}: CurrentRailMarkerProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)
  const lastTarget = useRef<HTMLElement | null>(null)
  const lastPosition = useRef<RailPosition | null>(null)

  useEffect(() => {
    const element = ref.current
    const container = element?.parentElement
    if (!element || !container) {
      return
    }

    if (paused) {
      lastTarget.current = null
      lastPosition.current = null
      animate(opacity, 0, { duration: durationFast })
      return
    }

    const position = measurePosition(container, target, element.offsetWidth || 2)
    if (!position) {
      animate(opacity, 0, { duration: durationFast })
      return
    }

    if (target === lastTarget.current && samePosition(lastPosition.current, position)) {
      return
    }

    // The first position, and the same row that moves because the tree around it changed, are
    // applied at once. Only a change of row travels.
    const instant =
      prefersReducedMotion || lastPosition.current === null || target === lastTarget.current
    const wasHidden = lastTarget.current === null

    const settle = (value: typeof x, to: number) => {
      if (instant) {
        value.jump(to)
      } else {
        animate(value, to, springHighlight)
      }
    }

    settle(x, position.left)
    settle(y, position.top)
    settle(height, position.height)

    if (instant || wasHidden) {
      opacity.jump(1)
    } else {
      animate(opacity, 1, { duration: durationFast })
    }

    lastTarget.current = target
    lastPosition.current = position
  }, [height, opacity, paused, prefersReducedMotion, target, version, x, y])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={classNames('m4x-current-rail', className)}
      style={{ height, opacity, x, y }}
    />
  )
}

function SingleCurrentRail({
  className,
  containerRef,
  paused = false,
  resolve,
  selector,
}: CurrentRailProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)

  useEffect(() => {
    const element = ref.current
    const container = containerRef?.current ?? element?.parentElement
    if (!element || !container) {
      return undefined
    }

    if (paused) {
      animate(opacity, 0, { duration: durationFast })
      return undefined
    }

    let frame: number | null = null
    let lastTarget: HTMLElement | null = null
    let lastPosition: RailPosition | null = null

    const update = () => {
      frame = null
      const found = container.querySelector<HTMLElement>(selector)
      const target = found && resolve ? resolve(found) : found
      const position = target ? measurePosition(container, target, element.offsetWidth || 2) : null

      if (!target || !position) {
        if (lastTarget) {
          lastTarget = null
          animate(opacity, 0, { duration: durationFast })
        }

        return
      }

      if (target === lastTarget && samePosition(lastPosition, position)) {
        return
      }

      const instant = prefersReducedMotion || lastPosition === null || target === lastTarget
      const wasHidden = lastTarget === null

      const settle = (value: typeof x, to: number) => {
        if (instant) {
          value.jump(to)
        } else {
          animate(value, to, springHighlight)
        }
      }

      settle(x, position.left)
      settle(y, position.top)
      settle(height, position.height)

      if (instant || wasHidden) {
        opacity.jump(1)
      } else {
        animate(opacity, 1, { duration: durationFast })
      }

      lastTarget = target
      lastPosition = position
    }

    const schedule = () => {
      frame ??= requestAnimationFrame(update)
    }

    const mutations = new MutationObserver(schedule)
    mutations.observe(container, {
      attributes: true,
      attributeFilter: [
        'data-current',
        'data-disabled',
        'data-active',
        'data-selected',
        'aria-current',
        'aria-expanded',
      ],
      childList: true,
      subtree: true,
    })
    const resizes = new ResizeObserver(schedule)
    resizes.observe(container)
    for (const child of container.children) {
      if (child !== element) {
        resizes.observe(child)
      }
    }

    container.setAttribute('data-current-indicator', '')
    schedule()

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
      }

      mutations.disconnect()
      resizes.disconnect()
      container.removeAttribute('data-current-indicator')
    }
  }, [containerRef, height, opacity, paused, prefersReducedMotion, resolve, selector, x, y])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={classNames('m4x-current-rail', className)}
      style={{ height, opacity, x, y }}
    />
  )
}

function MultipleCurrentRail({
  className,
  containerRef,
  paused = false,
  resolve,
  selector,
}: CurrentRailProps): ReactElement {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const [targets, setTargets] = useState<HTMLElement[]>([])
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const container = containerRef?.current ?? anchorRef.current?.parentElement
    if (!container) {
      return undefined
    }

    let frame: number | null = null

    const refresh = () => {
      frame = null
      const next = Array.from(container.querySelectorAll<HTMLElement>(selector))
        .map((row) => (resolve ? resolve(row) : row))
        .filter((row): row is HTMLElement => Boolean(row))

      setTargets((previous) =>
        previous.length === next.length && previous.every((row, index) => row === next[index])
          ? previous
          : next,
      )
      setVersion((current) => current + 1)
    }

    const schedule = () => {
      frame ??= requestAnimationFrame(refresh)
    }

    const mutations = new MutationObserver(schedule)
    mutations.observe(container, {
      attributes: true,
      attributeFilter: [
        'data-current',
        'data-disabled',
        'data-active',
        'data-selected',
        'aria-current',
        'aria-expanded',
      ],
      childList: true,
      subtree: true,
    })
    const resizes = new ResizeObserver(schedule)
    resizes.observe(container)
    for (const child of container.children) {
      if (child !== anchorRef.current) {
        resizes.observe(child)
      }
    }

    container.setAttribute('data-current-indicator', '')
    refresh()

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
      }

      mutations.disconnect()
      resizes.disconnect()
      container.removeAttribute('data-current-indicator')
    }
  }, [containerRef, resolve, selector])

  return (
    <>
      <span ref={anchorRef} hidden />
      {targets.map((target, index) => (
        <CurrentRailMarker
          className={className}
          key={index}
          paused={paused}
          target={target}
          version={version}
        />
      ))}
    </>
  )
}

/**
 * The marker of the current row. It sits on the guide line that leads to the row, and when the
 * current row changes it moves straight to the new one. Render it as a direct child of the
 * positioned container that holds the rows. The container gets `data-current-indicator` once the
 * marker works, so the rows can stop drawing their own.
 */
export function CurrentRail(props: CurrentRailProps): ReactElement {
  return props.multiple ? <MultipleCurrentRail {...props} /> : <SingleCurrentRail {...props} />
}
