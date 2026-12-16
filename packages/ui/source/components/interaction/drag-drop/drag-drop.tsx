import {
  closestCenter,
  type CollisionDetection,
  DndContext,
  type KeyboardCoordinateGetter,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  DragOverlay as Preview,
  useDndContext,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  type ButtonHTMLAttributes,
  createContext,
  forwardRef,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useRef,
} from 'react'
import { createPortal } from 'react-dom'

import { GripVertical } from '../../../icons/index.js'
import { assertDefined } from '../../internal/helpers/assert-defined.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './drag-drop.css'

/** Stable identity and application data carried through a gesture. */
export interface DragSource {
  /** Unique within this root. */
  id: string
  /** Name announced on pickup. */
  label: string
  /** Category used by destinations. */
  type?: string | undefined
  /** Application payload. */
  data?: unknown
}

/** A successful transfer. */
export interface DropResult {
  /** Original item. */
  source: DragSource
  /** Destination identifier. */
  target: string
  /** Movement in screen pixels. */
  delta: { x: number; y: number }
  /** Release point in viewport pixels for pointer gestures. */
  point: { x: number; y: number } | null
}

export interface DragDropProps {
  /** Sources and destinations sharing a gesture. */
  children: ReactNode
  /** Called once for a valid release. */
  onDrop: (result: DropResult) => void
  /** Called when activation succeeds. */
  onDragStart?: ((source: DragSource) => void) | undefined
  /** Reports changes to the tentative destination. */
  onTargetChange?: ((target: string | null) => void) | undefined
  /** Called on interruption or invalid release. */
  onCancel?: (() => void) | undefined
  /** Restrict movement to one screen axis. */
  axis?: 'x' | 'y' | undefined
  /**
   * Pointer travel before pickup, in pixels.
   * @default 5
   */
  distance?: number | undefined
  /**
   * Hit testing for pointer input.
   * @default 'pointer'
   */
  collision?: 'pointer' | 'center' | undefined
  /** Limit screen movement relative to the pickup point. */
  bounds?: { left: number; top: number; right: number; bottom: number } | undefined
  /**
   * Scroll near edges.
   * @default true
   */
  autoScroll?: boolean | undefined
}

export type DraggableProps = Omit<HTMLAttributes<HTMLDivElement>, 'id'> &
  DragSource & {
    /** Prevents pickup. */
    disabled?: boolean | undefined
    /** Leave the original in place when using a preview. */
    stationary?: boolean | undefined
  }

export type DroppableProps = Omit<HTMLAttributes<HTMLDivElement>, 'id'> & {
  /** Unique destination. */
  id: string
  /** Accessible destination name. */
  label?: string | undefined
  /** Allowed categories or a predicate. */
  accepts?: readonly string[] | ((source: DragSource) => boolean) | undefined
  /** Exclude from hit testing. */
  disabled?: boolean | undefined
}

export type DragHandleProps = ButtonHTMLAttributes<HTMLButtonElement>

export interface DragOverlayProps {
  /** Preview content, rendered only during a gesture. */
  children: ReactNode | ((source: DragSource) => ReactNode)
  /** Mount outside a clipped or scaled surface. */
  container?: Element | null | undefined
}

const HandleContext = createContext<(ReturnType<typeof useDraggable> & { label: string }) | null>(
  null,
)
function read(value: unknown): DragSource {
  if (
    !value ||
    typeof value !== 'object' ||
    !('id' in value) ||
    typeof value.id !== 'string' ||
    !('label' in value) ||
    typeof value.label !== 'string'
  )
    throw new Error('Missing drag source')
  return {
    id: value.id,
    label: value.label,
    type: 'type' in value && typeof value.type === 'string' ? value.type : undefined,
    data: 'data' in value ? value.data : undefined,
  }
}

function Root({
  children,
  onDrop,
  onCancel,
  onDragStart,
  onTargetChange,
  axis,
  distance = 5,
  collision = 'pointer',
  bounds,
  autoScroll = true,
}: DragDropProps): ReactElement {
  const text = useMessages(messages)
  const descriptionId = useId()
  const targets = useRef(new Map<string, HTMLElement>())
  const origin = useRef<HTMLElement | null>(null)
  const point = useRef<DropResult['point']>(null)
  const destination = useRef<string | null>(null)
  const keyboard: KeyboardCoordinateGetter = (event, { currentCoordinates }) => {
    const step =
      Number(['ArrowDown', 'ArrowRight'].includes(event.code)) -
      Number(['ArrowUp', 'ArrowLeft'].includes(event.code))
    if (!step) return undefined
    event.preventDefault()
    const ids = [...targets.current.entries()]
      .sort(([, a], [, b]) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      )
      .map(([id]) => id)
    const initial = step > 0 ? -1 : ids.length
    const index = destination.current === null ? initial : ids.indexOf(destination.current)
    const next = ids[index + step]
    if (next === undefined) return undefined
    destination.current = next
    const node = targets.current.get(next)
    if (node && 'scrollIntoView' in node)
      node.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    return { x: currentCoordinates.x + step, y: currentCoordinates.y + step }
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: Math.max(0, distance) } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: keyboard,
      keyboardCodes: {
        start: ['Space', 'Enter'],
        end: ['Space', 'Enter'],
        cancel: ['Escape', 'Tab'],
      },
    }),
  )
  const detect: CollisionDetection = (args) => {
    const source = read(args.active.data.current)
    const nodes = new Map<string, HTMLElement>()
    const droppableContainers = args.droppableContainers.filter((item) => {
      const accepts = item.data.current?.accepts as DroppableProps['accepts']
      const allowed =
        typeof accepts === 'function'
          ? accepts(source)
          : !accepts || (source.type !== undefined && accepts.includes(source.type))
      if (allowed && item.node.current) nodes.set(String(item.id), item.node.current)
      return allowed
    })
    targets.current = nodes
    point.current = args.pointerCoordinates
    if (!args.pointerCoordinates)
      return destination.current !== null && nodes.has(destination.current)
        ? [{ id: destination.current }]
        : []
    const hits = (collision === 'pointer' ? pointerWithin : closestCenter)({
      ...args,
      droppableContainers,
    })
    return hits.sort((a, b) => {
      const first = nodes.get(String(a.id))
      const second = nodes.get(String(b.id))
      if (!first || !second || first === second) return 0
      if (first.contains(second)) return 1
      return second.contains(first) ? -1 : 0
    })
  }

  function cancel(): void {
    origin.current?.focus()
    onCancel?.()
    onTargetChange?.(null)
  }

  return (
    <DndContext
      id={descriptionId}
      sensors={sensors}
      autoScroll={autoScroll}
      modifiers={
        axis || bounds
          ? [
              ({ transform }) => {
                const x = bounds
                  ? Math.min(bounds.right, Math.max(bounds.left, transform.x))
                  : transform.x
                const y = bounds
                  ? Math.min(bounds.bottom, Math.max(bounds.top, transform.y))
                  : transform.y
                return { ...transform, x: axis === 'y' ? 0 : x, y: axis === 'x' ? 0 : y }
              },
            ]
          : []
      }
      collisionDetection={detect}
      accessibility={{
        restoreFocus: false,
        screenReaderInstructions: { draggable: text.instructions },
        announcements: {
          onDragStart: ({ active }) => `${text.pick} ${read(active.data.current).label}`,
          onDragOver: ({ over }) =>
            over ? String(over.data.current?.label ?? over.id) : text.cancel,
          onDragEnd: ({ over }) =>
            over ? `${text.drop} ${String(over.data.current?.label ?? over.id)}` : text.cancel,
          onDragCancel: () => text.cancel,
        },
      }}
      onDragStart={({ active }) => {
        destination.current = null
        origin.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null
        onDragStart?.(read(active.data.current))
      }}
      onDragOver={({ over }) => onTargetChange?.(over ? String(over.id) : null)}
      onDragCancel={cancel}
      onDragEnd={({ active, over, delta }) => {
        if (!over || !targets.current.has(String(over.id))) {
          cancel()
          return
        }

        const target = String(over.id)
        const node = targets.current.get(target)
        onDrop({ source: read(active.data.current), target, delta, point: point.current })
        onTargetChange?.(null)
        requestAnimationFrame(() => {
          if (node?.isConnected) node.focus()
        })
      }}
    >
      {children}
    </DndContext>
  )
}

export const Draggable = forwardRef<HTMLDivElement, DraggableProps>(function Draggable(
  { id, label, type, data, disabled = false, stationary = false, className, style, ...props },
  ref,
) {
  const drag = useDraggable({ id, data: { id, label, type, data }, disabled })
  const move = drag.transform
  return (
    <HandleContext.Provider value={{ ...drag, label }}>
      <div
        {...props}
        ref={(node) => {
          drag.setNodeRef(node)
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        className={classNames('m4x-drag-drop__source', className)}
        data-dragging={drag.isDragging || undefined}
        style={{
          ...style,
          ...(move && !stationary && { translate: `${String(move.x)}px ${String(move.y)}px` }),
        }}
      />
    </HandleContext.Provider>
  )
})

export const DragHandle = forwardRef<HTMLButtonElement, DragHandleProps>(function DragHandle(
  { className, children, disabled, ...props },
  ref,
) {
  const drag = assertDefined(useContext(HandleContext), 'DragHandle needs a Draggable')
  return (
    <button
      {...drag.attributes}
      aria-roledescription={undefined}
      aria-label={drag.label}
      {...props}
      {...drag.listeners}
      onPointerDown={(event) => {
        props.onPointerDown?.(event)
        if (!event.defaultPrevented) drag.listeners?.onPointerDown?.(event)
      }}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        if (!event.defaultPrevented) drag.listeners?.onKeyDown?.(event)
      }}
      ref={(node) => {
        drag.setActivatorNodeRef(node)
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      disabled={disabled === true || drag.attributes['aria-disabled']}
      type="button"
      className={classNames('m4x-drag-drop__handle', className)}
    >
      {children ?? <GripVertical aria-hidden="true" />}
    </button>
  )
})

export const Droppable = forwardRef<HTMLDivElement, DroppableProps>(function Droppable(
  { id, label, accepts, disabled = false, className, ...props },
  ref,
) {
  const drop = useDroppable({ id, disabled, data: { label: label ?? id, accepts } })
  return (
    <div
      tabIndex={-1}
      aria-label={label}
      {...props}
      ref={(node) => {
        drop.setNodeRef(node)
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      className={classNames('m4x-drag-drop__target', className)}
      data-over={drop.isOver || undefined}
      data-disabled={disabled || undefined}
    />
  )
})

export function DragOverlay({ children, container }: DragOverlayProps): ReactElement {
  const { active } = useDndContext()
  const preview = (
    <Preview dropAnimation={null}>
      {active ? (
        <div aria-hidden="true" inert>
          {typeof children === 'function' ? children(read(active.data.current)) : children}
        </div>
      ) : null}
    </Preview>
  )
  return container ? createPortal(preview, container) : preview
}

export interface DragDropComponent {
  /** Coordinates a set of sources and targets. */
  Root: typeof Root
  /** Carries the item data. */
  Draggable: typeof Draggable
  /** Accepts matching items. */
  Droppable: typeof Droppable
  /** Starts dragging with pointer or keyboard. */
  Handle: typeof DragHandle
  /** Displays a floating copy. */
  Overlay: typeof DragOverlay
}

export const DragDrop: DragDropComponent = {
  Root,
  Draggable,
  Droppable,
  Handle: DragHandle,
  Overlay: DragOverlay,
}
