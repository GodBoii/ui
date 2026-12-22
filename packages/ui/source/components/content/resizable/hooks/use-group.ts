import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'

import { type GroupContextValue, type HandleAria, type HandleRegistration } from '../context.js'
import {
  type Axis,
  deriveConstraints,
  holdCursor,
  measureAxis,
  type PanelRegistration,
  sortPanels,
} from '../helpers/group.js'
import {
  adjustLayoutByDelta,
  calculateAriaValues,
  calculateDefaultLayout,
  type Constraints,
  type Layout,
  layoutNumbersEqual,
  layoutsEqual,
  resizePanel,
  validateLayout,
} from '../helpers/layout.js'

interface Engine {
  axisSize: number
  constraints: Constraints[]
  /** The panels have no size yet, as when the group is hidden. */
  deferred: boolean
  items: PanelRegistration[]
  layout: Layout
  /** Handle id to the positions of the panel before it and the one after. */
  pairs: Map<string, [number, number]>
  /** The layout that was asked for, which the panels clamp but do not forget. */
  requested: Layout
}

interface Drag {
  axisSize: number
  cursor: string
  id: string
  initial: Layout
  pair: [number, number]
  release: () => void
  x: number
  y: number
}

interface View {
  aria: { [id: string]: HandleAria | undefined }
  dragging: string | undefined
  layout: Layout | undefined
}

function sameConstraints(first: readonly Constraints[], second: readonly Constraints[]): boolean {
  return (
    first.length === second.length &&
    first.every((one, index) => {
      const other = second[index]

      return (
        other !== undefined &&
        one.id === other.id &&
        one.collapsedSize === other.collapsedSize &&
        one.collapsible === other.collapsible &&
        one.defaultSize === other.defaultSize &&
        one.disabled === other.disabled &&
        one.maxSize === other.maxSize &&
        one.minSize === other.minSize
      )
    })
  )
}

/** Without any limit, a layout is only made to add up to 100. */
function normalize(ids: readonly string[], layout: Layout): Layout {
  return validateLayout(
    layout,
    ids.map((id) => ({
      collapsedSize: 0,
      collapsible: false,
      defaultSize: undefined,
      disabled: undefined,
      id,
      maxSize: 100,
      minSize: 0,
    })),
  )
}

/** The state of a group of panels: their sizes, and what moves them. */
export function useGroup({
  axis,
  defaultLayout,
  disabled,
  onLayoutChange,
}: {
  axis: Axis
  defaultLayout: Layout | undefined
  disabled: boolean | undefined
  onLayoutChange: ((layout: Layout) => void) | undefined
}): { context: GroupContextValue; ref: (element: HTMLDivElement | null) => void } {
  const element = useRef<HTMLDivElement | null>(null)
  const panels = useRef(new Map<string, PanelRegistration>())
  const handles = useRef(new Map<string, HandleRegistration>())
  const [version, setVersion] = useState(0)
  const [view, setView] = useState<View>({ aria: {}, dragging: undefined, layout: undefined })
  const engine = useRef<Engine | undefined>(undefined)
  const notified = useRef<Layout>({})
  const sizes = useRef(new Map<string, number>())
  const remembered = useRef(new Map<string, Layout>())
  const expanded = useRef(new Map<string, number>())
  const drag = useRef<Drag | undefined>(undefined)
  const settled = useRef(false)
  const latest = useRef({ axis, defaultLayout, disabled, onLayoutChange })

  latest.current = { axis, defaultLayout, disabled, onLayoutChange }

  const changed = useCallback(() => {
    if (settled.current) {
      setVersion((current) => current + 1)
    }
  }, [])

  const publish = (next: Engine, completed: boolean) => {
    const previous = engine.current

    engine.current = next
    remembered.current.set(next.items.map(({ id }) => id).join(','), next.requested)

    // A panel that has just been collapsed is restored to the size it had.
    if (previous && !previous.deferred) {
      for (const panel of next.constraints) {
        const before = previous.layout[panel.id]

        if (
          panel.collapsible &&
          before !== undefined &&
          layoutNumbersEqual(panel.collapsedSize, next.layout[panel.id] ?? 0) &&
          !layoutNumbersEqual(panel.collapsedSize, before)
        ) {
          expanded.current.set(panel.id, before)
        }
      }
    }

    const aria: { [id: string]: HandleAria | undefined } = {}

    for (const [id, [before]] of next.pairs) {
      const panel = next.items[before]

      if (panel) {
        const { max, min, now } = calculateAriaValues(
          next.layout,
          next.constraints,
          panel.id,
          before,
        )

        aria[id] = { controls: panel.id, max, min, now }
      }
    }

    setView((current) => ({ ...current, aria, layout: next.layout }))

    if (next.deferred || next.items.length === 0) {
      return
    }

    if (completed && !layoutsEqual(notified.current, next.layout)) {
      notified.current = next.layout
      latest.current.onLayoutChange?.(next.layout)
    }

    for (const panel of next.items) {
      const size = next.layout[panel.id]

      if (size !== undefined && sizes.current.get(panel.id) !== size) {
        sizes.current.set(panel.id, size)
        panel.onResize?.(size)
      }
    }
  }

  // Measures the panels and gives them their first sizes, and again when the set of them changes.
  useLayoutEffect(() => {
    const group = element.current

    if (!group) {
      return undefined
    }

    const items = sortPanels(panels.current.values())
    const axisSize = measureAxis(items, axis)
    const constraints = deriveConstraints(items, axisSize)
    const ids = items.map(({ id }) => id)
    const known = latest.current.defaultLayout
    const given =
      known &&
      Object.keys(known).length === ids.length &&
      ids.every((id) => known[id] !== undefined)
        ? known
        : undefined
    const unsafe =
      remembered.current.get(ids.join(',')) ?? given ?? calculateDefaultLayout(constraints)
    const pairs = new Map<string, [number, number]>()
    let before = -1
    let waiting: string[] = []

    for (const child of group.children) {
      const position = ids.indexOf(child.id)

      if (position !== -1) {
        for (const handle of waiting) {
          if (before !== -1) {
            pairs.set(handle, [before, position])
          }
        }

        waiting = []
        before = position
      } else if (handles.current.has(child.id)) {
        waiting.push(child.id)
      }
    }

    if (ids.length > 0) {
      publish(
        {
          axisSize,
          constraints,
          deferred: axisSize === 0,
          items,
          layout: validateLayout(unsafe, constraints),
          pairs,
          requested: normalize(ids, unsafe),
        },
        true,
      )
    }

    settled.current = true

    return () => {
      settled.current = false
    }
    // `publish` reads only refs and state setters, which do not change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axis, version])

  // The panels are measured again when the group changes size.
  useLayoutEffect(() => {
    const group = element.current

    if (!group) {
      return undefined
    }

    const observer = new ResizeObserver(() => {
      const current = engine.current

      if (!current) {
        return
      }

      const axisSize = measureAxis(current.items, axis)

      if (axisSize === 0) {
        return
      }

      const constraints = deriveConstraints(current.items, axisSize)
      let requested = current.requested

      if (current.deferred) {
        const known = latest.current.defaultLayout
        const ids = current.items.map(({ id }) => id)
        const given =
          known &&
          Object.keys(known).length === ids.length &&
          ids.every((id) => known[id] !== undefined)
            ? known
            : undefined

        requested = normalize(
          ids,
          remembered.current.get(ids.join(',')) ?? given ?? calculateDefaultLayout(constraints),
        )
      }

      const layout = validateLayout(requested, constraints)

      if (
        !current.deferred &&
        layoutsEqual(current.layout, layout) &&
        sameConstraints(current.constraints, constraints) &&
        current.axisSize === axisSize
      ) {
        return
      }

      publish(
        { ...current, axisSize, constraints, deferred: false, layout, requested },
        !drag.current,
      )
    })

    observer.observe(group)

    return () => {
      observer.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axis])

  const handlers = useMemo<GroupContextValue['handlers']>(() => {
    const move = (delta: number, id: string, trigger: 'keyboard') => {
      const current = engine.current
      const pair = current?.pairs.get(id)

      if (!current || !pair || current.deferred) {
        return
      }

      const layout = validateLayout(
        adjustLayoutByDelta({
          constraints: current.constraints,
          delta,
          initialLayout: current.layout,
          pivots: pair,
          previousLayout: current.layout,
          trigger,
        }),
        current.constraints,
      )

      if (!layoutsEqual(current.layout, layout)) {
        publish({ ...current, layout, requested: layout }, true)
      }
    }

    const usable = (id: string): boolean =>
      !latest.current.disabled && handles.current.get(id)?.disabled !== true

    const moveDrag = (id: string, event: { clientX: number; clientY: number }) => {
      const current = engine.current
      const dragging = drag.current

      if (!current || !dragging || dragging.id !== id) {
        return
      }

      const horizontal = latest.current.axis === 'horizontal'
      const delta =
        ((horizontal ? event.clientX - dragging.x : event.clientY - dragging.y) /
          dragging.axisSize) *
        100
      const layout = adjustLayoutByDelta({
        constraints: current.constraints,
        delta,
        initialLayout: dragging.initial,
        pivots: dragging.pair,
        previousLayout: current.layout,
        trigger: 'mouse-or-touch',
      })
      const owner = element.current?.ownerDocument
      let cursor = horizontal ? 'ew-resize' : 'ns-resize'

      if (layoutsEqual(layout, current.layout)) {
        // A layout that does not move means the pointer is past what the panels allow.
        if (delta !== 0) {
          const [low, high] = horizontal
            ? (['e-resize', 'w-resize'] as const)
            : (['s-resize', 'n-resize'] as const)

          cursor = delta < 0 ? low : high
        }
      } else {
        publish({ ...current, layout, requested: layout }, false)
      }

      if (owner && dragging.cursor !== cursor) {
        dragging.release()
        dragging.release = holdCursor(owner, cursor)
        dragging.cursor = cursor
      }
    }

    const endDrag = (id: string, event: { clientX: number; clientY: number }, commit: boolean) => {
      const current = drag.current

      if (!current || current.id !== id) {
        return
      }

      if (commit) {
        moveDrag(id, event)
      }

      drag.current = undefined
      current.release()
      setView((state) => ({ ...state, dragging: undefined }))

      const latestLayout = engine.current?.layout

      if (latestLayout && !layoutsEqual(notified.current, latestLayout)) {
        notified.current = latestLayout
        latest.current.onLayoutChange?.(latestLayout)
      }
    }

    return {
      doubleClick: (id) => {
        const current = engine.current
        const pair = current?.pairs.get(id)

        if (!current || !pair || !usable(id)) {
          return
        }

        const target = pair
          .map((position) => current.constraints[position])
          .find((panel) => panel?.defaultSize !== undefined)

        if (target?.defaultSize === undefined) {
          return
        }

        const layout = validateLayout(
          resizePanel(current.constraints, current.layout, target.id, target.defaultSize),
          current.constraints,
        )

        if (!layoutsEqual(current.layout, layout)) {
          publish({ ...current, layout, requested: layout }, true)
        }
      },
      endDrag,
      key: (id, key, shift) => {
        const current = engine.current
        const pair = current?.pairs.get(id)

        if (!current || !pair || !usable(id)) {
          return false
        }

        const horizontal = latest.current.axis === 'horizontal'
        const steps: { [key: string]: number | undefined } = {
          ArrowDown: horizontal ? undefined : 5,
          ArrowLeft: horizontal ? -5 : undefined,
          ArrowRight: horizontal ? 5 : undefined,
          ArrowUp: horizontal ? undefined : -5,
          End: 100,
          Home: -100,
        }

        if (key in steps) {
          const step = steps[key]

          if (step !== undefined) {
            move(step, id, 'keyboard')
          }

          return true
        }

        if (key === 'Enter') {
          const primary = current.constraints[pair[0]]

          if (primary?.collapsible) {
            const before = current.layout[primary.id] ?? 0
            const open = expanded.current.get(primary.id)
            const next = layoutNumbersEqual(primary.collapsedSize, before)
              ? (open ?? primary.minSize)
              : primary.collapsedSize

            move(next - before, id, 'keyboard')
          }

          return true
        }

        if (key === 'F6') {
          const usableHandles = [...(element.current?.children ?? [])].filter(
            (child) =>
              handles.current.has(child.id) && handles.current.get(child.id)?.disabled !== true,
          )
          const index = usableHandles.findIndex((child) => child.id === id)
          const target =
            usableHandles[
              shift
                ? (index > 0 ? index : usableHandles.length) - 1
                : (index + 1) % usableHandles.length
            ]

          if (target instanceof HTMLElement) {
            target.focus({ preventScroll: true })
          }

          return true
        }

        return false
      },
      moveDrag,
      startDrag: (id, event) => {
        const current = engine.current
        const pair = current?.pairs.get(id)
        const owner = element.current?.ownerDocument

        if (!current || !pair || !owner || !usable(id) || drag.current) {
          return false
        }

        const horizontal = latest.current.axis === 'horizontal'

        drag.current = {
          axisSize: measureAxis(current.items, latest.current.axis),
          cursor: horizontal ? 'ew-resize' : 'ns-resize',
          id,
          initial: current.layout,
          pair,
          release: holdCursor(owner, horizontal ? 'ew-resize' : 'ns-resize'),
          x: event.clientX,
          y: event.clientY,
        }
        setView((state) => ({ ...state, dragging: id }))

        return true
      },
    }
  }, [])

  const registerPanel = useCallback(
    (panel: PanelRegistration) => {
      panels.current.set(panel.id, panel)
      changed()

      return () => {
        if (panels.current.get(panel.id) === panel) {
          panels.current.delete(panel.id)
          sizes.current.delete(panel.id)
        }

        changed()
      }
    },
    [changed],
  )
  const registerHandle = useCallback(
    (handle: HandleRegistration) => {
      handles.current.set(handle.id, handle)
      changed()

      return () => {
        if (handles.current.get(handle.id) === handle) {
          handles.current.delete(handle.id)
        }

        changed()
      }
    },
    [changed],
  )

  const context = useMemo<GroupContextValue>(
    () => ({
      aria: view.aria,
      axis,
      disabled: latest.current.disabled ?? false,
      dragging: view.dragging,
      firstLayout: defaultLayout,
      handlers,
      layout: view.layout,
      registerHandle,
      registerPanel,
    }),
    [axis, defaultLayout, disabled, handlers, registerHandle, registerPanel, view],
  )

  const ref = useCallback((node: HTMLDivElement | null) => {
    element.current = node
  }, [])

  return { context, ref }
}
