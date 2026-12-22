import {
  type CSSProperties,
  forwardRef,
  type PointerEvent,
  type Ref,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { groupContext, useGroupContext } from '../context.js'
import { toLayoutSize } from '../helpers/size.js'
import { useGroup } from '../hooks/use-group.js'
import type { ResizableHandleProps, ResizablePanelProps, ResizableRootProps } from '../types.js'

/** Hands an element to every ref that asks for it. */
function share<TElement>(...refs: (Ref<TElement> | undefined)[]) {
  return (element: TElement | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(element)
      } else if (ref) {
        ref.current = element
      }
    }
  }
}

export const ResizableRoot = forwardRef<HTMLDivElement, ResizableRootProps>(function ResizableRoot(
  {
    className,
    defaultLayout,
    disabled,
    onLayoutChange,
    orientation = 'horizontal',
    style,
    ...props
  },
  ref,
) {
  const { context, ref: groupRef } = useGroup({
    axis: orientation,
    defaultLayout,
    disabled,
    onLayoutChange,
  })

  return (
    <groupContext.Provider value={context}>
      <div
        {...props}
        ref={share(groupRef, ref)}
        data-group=""
        className={classNames('m4x-resizable', className)}
        style={{
          height: '100%',
          width: '100%',
          overflow: 'hidden',
          ...style,
          display: 'flex',
          flexDirection: orientation === 'horizontal' ? 'row' : 'column',
          flexWrap: 'nowrap',
          touchAction: orientation === 'horizontal' ? 'pan-y' : 'pan-x',
        }}
      />
    </groupContext.Provider>
  )
})

// What a panel keeps to itself, so that the group can measure and place it.
const panelStyle: CSSProperties = {
  border: 'none',
  borderWidth: 0,
  height: 'auto',
  margin: 0,
  maxHeight: '100%',
  maxWidth: '100%',
  minHeight: 0,
  minWidth: 0,
  padding: 0,
  width: 'auto',
}

export const ResizablePanel = forwardRef<HTMLDivElement, ResizablePanelProps>(
  function ResizablePanel(
    {
      children,
      className,
      collapsedSize,
      collapsible = false,
      defaultSize,
      disabled,
      id: idProp,
      maxSize,
      minSize,
      onResize,
      style,
      ...props
    },
    ref,
  ) {
    const generated = useId()
    const id = idProp ?? generated
    const { axis, firstLayout, layout, registerPanel } = useGroupContext()
    const element = useRef<HTMLDivElement | null>(null)
    const resize = useRef(onResize)
    const hasResize = onResize !== undefined

    resize.current = onResize

    useLayoutEffect(() => {
      const node = element.current

      if (!node) {
        return undefined
      }

      const lengthOf = (size: typeof defaultSize) =>
        size === undefined ? undefined : toLayoutSize(size)

      return registerPanel({
        collapsedSize: lengthOf(collapsedSize),
        collapsible,
        defaultSize: lengthOf(defaultSize),
        disabled,
        element: node,
        id,
        maxSize: lengthOf(maxSize),
        minSize: lengthOf(minSize),
        onResize: hasResize
          ? (size) => {
              resize.current?.(size)
            }
          : undefined,
      })
    }, [
      collapsedSize,
      collapsible,
      defaultSize,
      disabled,
      hasResize,
      id,
      maxSize,
      minSize,
      registerPanel,
    ])

    // Before the group has measured the panels, they start at the sizes that were asked for.
    const grow = layout?.[id] ?? firstLayout?.[id]
    let collapseAt: number | undefined = 0
    if (collapsedSize !== undefined) {
      if (typeof collapsedSize === 'number') {
        collapseAt = collapsedSize
      } else {
        collapseAt = collapsedSize.endsWith('%') ? Number.parseFloat(collapsedSize) : undefined
      }
    }

    const collapsed = grow !== undefined && collapseAt !== undefined && grow <= collapseAt + 0.001
    let sizing: CSSProperties = { flexGrow: 1 }

    if (grow !== undefined) {
      sizing = { flexGrow: grow }
    } else if (defaultSize !== undefined) {
      sizing = { flexBasis: toLayoutSize(defaultSize), flexGrow: undefined, flexShrink: undefined }
    }

    return (
      <div
        {...props}
        ref={share(element, ref)}
        data-disabled={disabled ? true : undefined}
        data-panel=""
        id={id}
        inert={collapsed || undefined}
        aria-hidden={collapsed || undefined}
        style={{
          ...panelStyle,
          display: 'flex',
          flexBasis: 0,
          flexShrink: 1,
          overflow: 'visible',
          ...sizing,
        }}
      >
        <div
          className={classNames('m4x-resizable__panel', className)}
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            flexGrow: 1,
            overflow: 'auto',
            ...style,
            touchAction: axis === 'horizontal' ? 'pan-y' : 'pan-x',
          }}
        >
          {children}
        </div>
      </div>
    )
  },
)

export const ResizableHandle = forwardRef<HTMLDivElement, ResizableHandleProps>(
  function ResizableHandle(
    {
      children,
      className,
      disabled: ownDisabled = false,
      grip = false,
      id: idProp,
      onBlur,
      onDoubleClick,
      onFocus,
      onKeyDown,
      onLostPointerCapture,
      onPointerCancel,
      onPointerDown,
      onPointerEnter,
      onPointerLeave,
      onPointerMove,
      onPointerUp,
      style,
      ...props
    },
    ref,
  ) {
    const generated = useId()
    const id = idProp ?? generated
    const {
      aria,
      axis,
      disabled: groupDisabled,
      dragging,
      handlers,
      registerHandle,
    } = useGroupContext()
    const disabled = ownDisabled || groupDisabled
    const element = useRef<HTMLDivElement | null>(null)
    const [focused, setFocused] = useState(false)
    const [hovered, setHovered] = useState(false)
    const values = aria[id]
    let state = 'inactive'

    if (disabled) {
      state = 'disabled'
    } else if (dragging === id) {
      state = 'active'
    } else if (focused) {
      state = 'focus'
    } else if (hovered) {
      state = 'hover'
    }

    useLayoutEffect(() => {
      const node = element.current

      return node ? registerHandle({ disabled, element: node, id }) : undefined
    }, [disabled, id, registerHandle])

    const release = (event: PointerEvent<HTMLDivElement>, commit: boolean) => {
      handlers.endDrag(id, event, commit)

      if (
        'hasPointerCapture' in event.currentTarget &&
        event.currentTarget.hasPointerCapture(event.pointerId)
      ) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    }

    return (
      <div
        {...props}
        ref={share(element, ref)}
        aria-controls={values?.controls}
        aria-disabled={disabled ? true : undefined}
        aria-orientation={axis === 'horizontal' ? 'vertical' : 'horizontal'}
        aria-valuemax={values?.max}
        aria-valuemin={values?.min}
        aria-valuenow={values?.now}
        className={classNames('m4x-resizable__handle', className)}
        data-separator={state}
        id={id}
        role="separator"
        style={{
          flexBasis: 'auto',
          ...(disabled && { cursor: 'not-allowed' }),
          ...style,
          flexGrow: 0,
          flexShrink: 0,
          touchAction: 'none',
        }}
        tabIndex={disabled ? undefined : 0}
        onBlur={(event) => {
          onBlur?.(event)
          setFocused(false)
        }}
        onDoubleClick={(event) => {
          onDoubleClick?.(event)

          if (!event.defaultPrevented) {
            handlers.doubleClick(id)
          }
        }}
        onFocus={(event) => {
          onFocus?.(event)
          setFocused(true)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)

          if (!event.defaultPrevented && handlers.key(id, event.key, event.shiftKey)) {
            event.preventDefault()
          }
        }}
        onLostPointerCapture={(event) => {
          onLostPointerCapture?.(event)
          handlers.endDrag(id, event, false)
        }}
        onPointerCancel={(event) => {
          onPointerCancel?.(event)
          release(event, false)
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event)

          if (event.defaultPrevented || (event.pointerType === 'mouse' && event.button > 0)) {
            return
          }

          if (handlers.startDrag(id, event)) {
            event.preventDefault()
            event.currentTarget.focus({ preventScroll: true })

            if ('setPointerCapture' in event.currentTarget) {
              event.currentTarget.setPointerCapture(event.pointerId)
            }
          }
        }}
        onPointerEnter={(event) => {
          onPointerEnter?.(event)
          setHovered(event.pointerType !== 'touch')
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          setHovered(false)
        }}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          handlers.moveDrag(id, event)
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event)
          release(event, true)
        }}
      >
        {grip && <span className="m4x-resizable__grip" aria-hidden="true" />}
        {children}
      </div>
    )
  },
)
