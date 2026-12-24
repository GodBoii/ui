'use client'

import { type MotionStyle, Reorder, useDragControls, useReducedMotion } from 'motion/react'
import {
  createContext,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
  useContext,
  useMemo,
  useState,
} from 'react'

import { dragReturnInstant, dragReturnSpring, springLayout } from '../../../../styles/motion.js'
import { omitUndefined } from '../../helpers/omit-undefined.js'

import type { DragAxis } from './types.js'

export { useDragControls }

interface DragReorderContextValue {
  bounds: RefObject<HTMLElement | null>
}

const dragReorderContext = createContext<DragReorderContextValue | null>(null)

export interface DragReorderGroupProps<TValue> extends Omit<
  HTMLAttributes<HTMLElement>,
  | 'children'
  | 'style'
  | 'onAnimationStart'
  | 'onChange'
  | 'onDrag'
  | 'onDragEnd'
  | 'onDragStart'
  | 'onAnimationEnd'
> {
  /** Axis in which the items move. */
  axis: DragAxis
  /** Ref to the list element, also used to keep dragged items inside it. */
  bounds: RefObject<HTMLElement | null>
  children: ReactNode
  /** Called with the new order. */
  onReorder: (value: TValue[]) => void
  /** The values in their current order. */
  values: readonly TValue[]
  /**
   * Element rendered for the list. Defaults to Motion's default list element.
   */
  element?: 'div' | 'ul' | undefined
  /** Styles of the list. */
  style?: MotionStyle | undefined
}

/**
 * Internal list primitive over Motion's `Reorder.Group`. It owns the drag constraints and exposes
 * the bounds to its items.
 */
export function DragReorderGroup<TValue>({
  axis,
  bounds,
  children,
  element,
  onReorder,
  style,
  values,
  ...props
}: DragReorderGroupProps<TValue>): ReactNode {
  const setRef = useMemo(
    () => (node: HTMLElement | null) => {
      ;(bounds as { current: HTMLElement | null }).current = node
    },
    [bounds],
  )
  const context = useMemo<DragReorderContextValue>(() => ({ bounds }), [bounds])

  return (
    <dragReorderContext.Provider value={context}>
      <Reorder.Group
        {...omitUndefined({
          ...props,
          ...(element ? { as: element } : {}),
          axis,
          style,
          values: [...values],
          onReorder,
        })}
        ref={setRef}
      >
        {children}
      </Reorder.Group>
    </dragReorderContext.Provider>
  )
}

export interface DragReorderItemProps<TValue> extends Omit<
  HTMLAttributes<HTMLElement>,
  | 'children'
  | 'style'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onChange'
  | 'onDrag'
  | 'onDragEnd'
  | 'onDragStart'
> {
  /** The value this item stands for. */
  value: TValue
  /** Keeps the dragging look while another input, such as the keyboard, holds the item. */
  active?: boolean | undefined
  /** Element rendered for the item. Defaults to Motion's default list item. */
  as?: 'div' | 'li' | undefined
  children?: ReactNode | undefined
  /** Motion drag controls for a handle-only drag. */
  dragControls?: ReturnType<typeof useDragControls> | undefined
  /** Whether the item itself starts a pointer drag. Defaults to `true`. */
  dragListener?: boolean | undefined
  /** Called when a pointer drag of the item starts. */
  onDragStart?: (() => void) | undefined
  /** Called when a pointer drag of the item ends. */
  onDragEnd?: (() => void) | undefined
}

/** Internal item primitive over Motion's `Reorder.Item`. Tracks dragging and drag constraints. */
export function DragReorderItem<TValue>({
  active = false,
  as,
  children,
  dragControls,
  dragListener,
  onDragEnd,
  onDragStart,
  value,
  ...props
}: DragReorderItemProps<TValue>): ReactNode {
  const context = useContext(dragReorderContext)
  const reduceMotion = useReducedMotion()
  const [dragging, setDragging] = useState(false)

  return (
    <Reorder.Item
      {...omitUndefined({
        ...props,
        ...(as ? { as } : {}),
        dragConstraints: context?.bounds,
        dragControls,
        dragListener,
      })}
      data-dragging={dragging || active || undefined}
      value={value}
      dragElastic={0}
      dragTransition={reduceMotion ? dragReturnInstant : dragReturnSpring}
      tabIndex={-1}
      transition={reduceMotion ? { duration: 0 } : springLayout}
      onDragEnd={() => {
        setDragging(false)
        onDragEnd?.()
      }}
      onDragStart={() => {
        setDragging(true)
        onDragStart?.()
      }}
    >
      {children}
    </Reorder.Item>
  )
}
