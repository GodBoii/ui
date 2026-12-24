import type { MotionStyle } from 'motion/react'
import {
  createContext,
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
  useContext,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { GripVertical } from '../../../icons/index.js'
import { assertDefined } from '../../internal/helpers/assert-defined.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useMessages } from '../../internal/i18n/messages.js'
import {
  DragReorderGroup,
  DragReorderItem,
  getReorderTargetIndex,
  prefersRtl,
  reorderValues,
  useDragControls,
} from '../../internal/primitives/drag/index.js'

import { messages } from './messages.js'

import '../../internal/styles/visually-hidden.css'
import './sortable.css'

/** Axis along which the items are ordered. */
export type SortableOrientation = 'horizontal' | 'vertical'

/** Imperative controls for a `Sortable` list. */
export interface SortableController {
  /** Releases the item picked up by keyboard or assistive technology. */
  drop: () => void
}

type NativeListProps = Omit<
  HTMLAttributes<HTMLUListElement>,
  | 'children'
  | 'onAnimationStart'
  | 'onChange'
  | 'onDrag'
  | 'onDragEnd'
  | 'onDragStart'
  | 'onAnimationEnd'
  | 'style'
>

/** Props for a list that people put in order. */
export type SortableProps<TValue> = NativeListProps & {
  /** One `Sortable.Item` for each value, in the same order. */
  children: ReactNode
  /** Called with the new order every time an item moves. */
  onValueChange: (value: TValue[]) => void
  /** The items, in their order. Each one must be different from the others. */
  value: readonly TValue[]
  /**
   * Announces picking up, moving, dropping, and cancelling in a live region. Turn it off when
   * a parent announces for a group of lists.
   * @default `true`
   */
  announce?: boolean | undefined
  /**
   * Keeps the order as it is.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Called with the value of the item when a pointer drag starts.
   */
  onDragStart?: ((value: TValue) => void) | undefined
  /**
   * Called with the value of the item when a pointer drag ends.
   */
  onDragEnd?: ((value: TValue) => void) | undefined
  /**
   * Called when an item is picked up or released, with its value or `null`.
   */
  onGrabChange?: ((value: TValue | null) => void) | undefined
  /**
   * Axis of the list. Defaults to `vertical`.
   * @default `'vertical'`
   */
  orientation?: SortableOrientation | undefined
  /** Styles of the list. */
  style?: MotionStyle | undefined
}

/** Props for one item of a {@link Sortable} list. */
export interface SortableItemProps<TValue> {
  /** Name of the item, for the name of its handle and for screen readers. */
  label: string
  /** The value in the list that this item stands for. */
  value: TValue
  /**
   * What the item shows beside its handle.
   * @default `label`
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

interface SortableState {
  bounds: RefObject<HTMLElement | null>
  disabled: boolean
  grabbed: unknown
  orientation: SortableOrientation
  drop: () => void
  dragEnd: (value: unknown) => void
  dragStart: (value: unknown) => void
  grab: (value: unknown, label: string) => void
  keyDown: (key: string, value: unknown, label: string) => boolean
  moving: { current: boolean }
}

const SortableContext = createContext<SortableState | null>(null)

const nothing = Symbol('nothing')

function SortableRoot<TValue>(
  {
    announce = true,
    children,
    className,
    disabled = false,
    onDragEnd,
    onDragStart,
    onGrabChange,
    onValueChange,
    orientation = 'vertical',
    value,
    ...props
  }: SortableProps<TValue>,
  ref: ForwardedRef<SortableController>,
): ReactElement {
  const text = useMessages(messages)

  const [grabbed, setGrabbed] = useState<unknown>(nothing)
  const [announcement, setAnnouncement] = useState('')
  const bounds = useRef<HTMLElement | null>(null)
  const before = useRef<readonly TValue[]>(value)
  const moving = useRef(false)
  const dragEndRef = useRef(onDragEnd)
  dragEndRef.current = onDragEnd
  const dragStartRef = useRef(onDragStart)
  dragStartRef.current = onDragStart
  const grabChangeRef = useRef(onGrabChange)
  grabChangeRef.current = onGrabChange

  function place(order: readonly TValue[], item: unknown): string {
    return text.place(order.indexOf(item as TValue) + 1, order.length)
  }

  function move(next: TValue[]): void {
    moving.current = true
    onValueChange(next)
  }

  function notifyGrab(next: unknown): void {
    setGrabbed(next)
    grabChangeRef.current?.(next === nothing ? null : (next as TValue))
  }

  function tell(message: string): void {
    if (announce) {
      setAnnouncement(message)
    }
  }

  const context: SortableState = {
    bounds,
    disabled,
    grabbed: disabled ? nothing : grabbed,
    orientation,
    moving,
    dragEnd(item) {
      dragEndRef.current?.(item as TValue)
    },
    dragStart(item) {
      dragStartRef.current?.(item as TValue)
    },
    grab(item, label) {
      before.current = value
      notifyGrab(item)
      tell(text.pickedUp(label, place(value, item)))
    },
    drop() {
      if (grabbed !== nothing) {
        notifyGrab(nothing)
        tell(text.dropped)
      }
    },
    keyDown(key, item, label) {
      if (disabled || grabbed !== item) {
        return false
      }

      if (key === 'Escape') {
        tell(text.cancelled(label, place(before.current, item)))
        move([...before.current])
        notifyGrab(nothing)

        return true
      }

      const from = value.indexOf(item as TValue)
      const target = getReorderTargetIndex({
        key,
        index: from,
        length: value.length,
        orientation,
        rtl: prefersRtl(),
      })

      if (target === undefined) {
        return false
      }

      if (target !== from && target >= 0 && target < value.length) {
        const next = reorderValues(value, item as TValue, target)
        tell(text.moved(label, place(next, item)))
        move(next)
      }

      return true
    },
  }

  useImperativeHandle(
    ref,
    () => ({
      drop: () => {
        context.drop()
      },
    }),
    [context],
  )

  return (
    <SortableContext.Provider value={context}>
      <DragReorderGroup
        {...omitUndefined(props)}
        axis={orientation === 'horizontal' ? 'x' : 'y'}
        bounds={bounds}
        className={classNames('m4x-sortable', `m4x-sortable--${orientation}`, className)}
        data-disabled={disabled || undefined}
        values={value}
        onReorder={onValueChange}
      >
        {children}
      </DragReorderGroup>
      {announce && (
        <span aria-live="assertive" className="m4x-visually-hidden" role="status">
          {announcement}
        </span>
      )}
    </SortableContext.Provider>
  )
}

function SortableItem<TValue>({
  children,
  className,
  label,
  value,
}: SortableItemProps<TValue>): ReactElement {
  const context = assertDefined(
    useContext(SortableContext),
    'Sortable.Item must be used within Sortable',
  )
  const text = useMessages(messages)
  const controls = useDragControls()
  const handleRef = useRef<HTMLButtonElement>(null)
  const pressed = useRef(false)
  const grabbed = context.grabbed === value

  // Moving an element can take the focus from it, so the handle of the moved item takes it back.
  useLayoutEffect(() => {
    if (grabbed && context.moving.current) {
      handleRef.current?.focus()
      context.moving.current = false
    }
  })

  return (
    <DragReorderItem
      active={grabbed}
      className={classNames('m4x-sortable__item', className)}
      dragControls={controls}
      dragListener={false}
      onDragEnd={() => {
        context.dragEnd(value)
      }}
      onDragStart={() => {
        context.dragStart(value)
      }}
      value={value}
    >
      <button
        ref={handleRef}
        aria-label={text.reorder(label)}
        aria-pressed={grabbed}
        className="m4x-sortable__handle"
        disabled={context.disabled}
        type="button"
        onBlur={() => {
          if (grabbed && !context.moving.current) {
            context.drop()
          }
        }}
        onClick={() => {
          // Only the keyboard and assistive technology pick up here: a pointer drags instead.
          if (pressed.current) {
            pressed.current = false
          } else if (grabbed) {
            context.drop()
          } else {
            context.grab(value, label)
          }
        }}
        onKeyDown={(event) => {
          pressed.current = false

          if (context.keyDown(event.key, value, label)) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        onPointerDown={(event) => {
          pressed.current = true

          if (!context.disabled && event.button === 0) {
            context.drop()
            controls.start(event)
          }
        }}
      >
        <GripVertical aria-hidden="true" />
      </button>
      <div className="m4x-sortable__content">{children ?? label}</div>
    </DragReorderItem>
  )
}

type SortableRootComponent = <TValue>(
  props: SortableProps<TValue> & { ref?: Ref<SortableController> },
) => ReactElement

/** The list and its item. */
export interface SortableItemComponent {
  Item: typeof SortableItem
}

/** The list and its item. */
export type SortableComponent = SortableRootComponent & SortableItemComponent

/**
 * A list that people put in order. Each item has a handle: they drag it, or press Space on it, move
 * the item with the arrow keys, and press Space again. Escape puts it back. It is built on the
 * library's internal reorder drag primitive.
 */
const SortableRootWithRef = forwardRef(SortableRoot) as SortableRootComponent

export const Sortable: SortableComponent = Object.assign(SortableRootWithRef, {
  Item: SortableItem,
})
