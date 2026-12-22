import type { PointerEvent as ReactPointerEvent } from 'react'

/** Axis along which a drag moves. */
export type DragAxis = 'x' | 'y'

/** Direction in which a list is laid out. */
export type DragOrientation = 'horizontal' | 'vertical'

/** Handlers for one pointer drag session. */
export interface PointerDragHandlers<TContext> {
  /** Session state handed back to every callback. */
  context: TContext
  /** Called for the activating move and every move after it. */
  onMove: (context: TContext, event: PointerEvent) => void
  /** Pointer travel in pixels before the gesture becomes a drag. */
  threshold?: number | undefined
  /** Called once the pointer crosses the threshold. */
  onActivate?: ((context: TContext, event: PointerEvent) => void) | undefined
  /** Called on pointer up after activation. */
  onDrop?: ((context: TContext, event: PointerEvent) => void) | undefined
  /** Called on Escape or pointer cancel after activation. */
  onCancel?: ((context: TContext, event: PointerEvent | undefined) => void) | undefined
}

/** Starts and cancels pointer drag sessions, and suppresses the click after a drag. */
export interface PointerDragController {
  start: <TContext>(
    event: ReactPointerEvent<Element>,
    handlers: PointerDragHandlers<TContext>,
  ) => void
  cancel: () => void
  /** Reports a click that followed a drag and clears the suppression. */
  consumeClickSuppression: () => boolean
}
