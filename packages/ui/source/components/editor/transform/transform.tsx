import {
  createContext,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  useContext,
  useState,
} from 'react'

import { assertDefined } from '../../internal/helpers/assert-defined.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { usePointerGesture } from '../../internal/helpers/use-pointer-gesture.js'
import type { SelectionBounds } from '../selection-box/index.js'

import './transform.css'

export interface TransformValue extends SelectionBounds {
  /** Clockwise rotation in degrees. */
  angle: number
}

export type ResizeDirection = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'

export type TransformProps = HTMLAttributes<HTMLDivElement> & {
  /** Committed geometry in local pixels. */
  value: TransformValue
  /** Receives the geometry on release or keyboard input. */
  onValueChange: (next: TransformValue) => void
  /** Temporary geometry while dragging, null on finish. */
  onPreview?: ((next: TransformValue | null) => void) | undefined
  /**
   * Parent scale.
   * @default 1
   */
  zoom?: number | undefined
  /**
   * Step for movement and resizing.
   * @default 1
   */
  step?: number | undefined
  /**
   * Minimum side length.
   * @default 1
   */
  minimum?: number | undefined
  /** Additional snapping or bounds policy. */
  constrain?: ((next: TransformValue) => TransformValue) | undefined
  /** Prevent all gestures. */
  disabled?: boolean | undefined
}

export interface TransformContentProps {
  /** Accessible name for the move control. */
  label: string
  /** Visual content. */
  children: ReactNode
  /** Inline styles for the move control. */
  style?: CSSProperties | undefined
  /** Class of the move control. */
  className?: string | undefined
}

export interface RotateHandleProps {
  /** Name of the handle. */
  label: string
  /** Custom handle. */
  children?: ReactNode
  /** Inline styles for the handle. */
  style?: CSSProperties | undefined
  /** Class of the handle. */
  className?: string | undefined
}

export interface ResizeHandleProps extends RotateHandleProps {
  /** Edge or corner. */
  direction: ResizeDirection
}

export interface ResizeHandlesProps {
  /** Accessible name for each direction. */
  getLabel: (direction: ResizeDirection) => string
  /** Edges and corners to include. Defaults to all eight. */
  directions?: readonly ResizeDirection[] | undefined
  /** Custom appearance for each grip. */
  children?: ((direction: ResizeDirection) => ReactNode) | undefined
}

type Action = ResizeDirection | 'move' | 'rotate'
interface State {
  disabled: boolean
  change: (action: Action, x: number, y: number) => TransformValue
  preview: (next: TransformValue | null) => void
  unit: number
  commit: (next: TransformValue) => void
}

const Context = createContext<State | null>(null)
function Root({
  value,
  onValueChange,
  onPreview,
  zoom = 1,
  step = 1,
  minimum = 1,
  constrain,
  disabled = false,
  style,
  className,
  children,
  ...props
}: TransformProps): ReactElement {
  const [draft, setDraft] = useState<TransformValue | null>(null)
  const { x, y, width, height, angle } = draft ?? value
  function change(action: Action, dx: number, dy: number): TransformValue {
    const unit = Math.max(1, step)
    const snap = (n: number) => Math.round(n / unit) * unit
    const next = { ...value }
    if (action === 'move') {
      next.x += snap(dx / zoom)
      next.y += snap(dy / zoom)
    } else if (action === 'rotate') {
      next.angle += dx
    } else {
      const radians = (value.angle * Math.PI) / 180
      const c = Math.cos(radians),
        s = Math.sin(radians)
      const horizontal = Number(action.includes('e')) - Number(action.includes('w'))
      const vertical = Number(action.includes('s')) - Number(action.includes('n'))
      next.width = Math.max(minimum, value.width + horizontal * snap((dx * c + dy * s) / zoom))
      next.height = Math.max(minimum, value.height + vertical * snap((dy * c - dx * s) / zoom))
      const dw = (next.width - value.width) / 2,
        dh = (next.height - value.height) / 2
      next.x += dw * horizontal * c - dh * vertical * s - dw
      next.y += dw * horizontal * s + dh * vertical * c - dh
    }

    return constrain?.(next) ?? next
  }

  return (
    <Context.Provider
      value={{
        disabled: disabled || zoom <= 0,
        unit: Math.max(1, step) * zoom,
        change,
        preview(next) {
          setDraft(next)
          onPreview?.(next)
        },
        commit: onValueChange,
      }}
    >
      <div
        {...props}
        data-transforming={draft ? true : undefined}
        className={classNames('m4x-transform', className)}
        style={{ left: x, top: y, width, height, rotate: `${String(angle)}deg`, ...style }}
      >
        {children}
      </div>
    </Context.Provider>
  )
}

function Control({
  action,
  label,
  style,
  className,
  children,
}: RotateHandleProps & { action: Action }): ReactElement {
  const { disabled, change, preview, commit, unit } = assertDefined(
    useContext(Context),
    'Transform controls require Transform.Root',
  )
  const handlers = usePointerGesture((event) => {
    if (disabled) return undefined
    const rect = event.currentTarget.parentElement?.getBoundingClientRect()
    if (!rect) return undefined
    const x = event.clientX - rect.left - rect.width / 2,
      y = event.clientY - rect.top - rect.height / 2
    let next: TransformValue | undefined
    return {
      update(dx, dy) {
        next =
          action === 'rotate'
            ? change(
                action,
                (Math.atan2(x * dy - y * dx, x * (x + dx) + y * (y + dy)) * 180) / Math.PI,
                0,
              )
            : change(action, dx, dy)
        preview(next)
      },
      finish(cancelled) {
        preview(null)
        if (!cancelled && next) commit(next)
      },
    }
  })
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      style={style}
      {...handlers}
      className={classNames('m4x-transform__control', className)}
      data-action={action}
      onKeyDown={(event) => {
        const amount = event.shiftKey ? 10 : 1
        const dx = (Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft')) * amount
        const dy = (Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp')) * amount
        if (dx || dy) {
          event.preventDefault()
          event.stopPropagation()
          commit(change(action, action === 'rotate' ? dx || dy : dx * unit, dy * unit))
        }
      }}
    >
      {children}
    </button>
  )
}

export function ResizeHandle({ direction, ...props }: ResizeHandleProps): ReactElement {
  return <Control {...props} action={direction} />
}

function ResizeHandles({
  getLabel,
  directions = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'],
  children,
}: ResizeHandlesProps): ReactElement {
  return (
    <>
      {directions.map((direction) => (
        <ResizeHandle key={direction} label={getLabel(direction)} direction={direction}>
          {children?.(direction)}
        </ResizeHandle>
      ))}
    </>
  )
}

export function RotateHandle(props: RotateHandleProps): ReactElement {
  return <Control {...props} action="rotate" />
}

function Content(props: TransformContentProps): ReactElement {
  return <Control {...props} action="move" />
}

export interface TransformComponent {
  /** Positioned frame. */
  Root: typeof Root
  /** Surface for moving noninteractive content. */
  Content: typeof Content
  /** Resize along an edge or corner. */
  ResizeHandle: typeof ResizeHandle
  /** Render several resize controls in one group. */
  ResizeHandles: typeof ResizeHandles
  /** Turn around the center. */
  RotateHandle: typeof RotateHandle
}

export const Transform: TransformComponent = {
  Root,
  Content,
  ResizeHandle,
  ResizeHandles,
  RotateHandle,
}
