'use client'

import {
  type ForwardedRef,
  forwardRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { ChevronDown, ChevronRight, Pencil, Plus, Search, Trash } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'
import { Empty } from '../../feedback/empty/index.js'
import { Input } from '../../fields/input/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { isRightToLeft } from '../../internal/helpers/is-right-to-left.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Sortable, type SortableController } from '../sortable/index.js'

import {
  findKanbanCard,
  isKanbanCardMoveAllowed,
  moveKanbanCard,
  moveKanbanColumn,
} from './helpers/kanban.js'
import { messages } from './messages.js'
import type {
  KanbanCard,
  KanbanColumn,
  KanbanColumnMove,
  KanbanMove,
  KanbanProps,
} from './types.js'

import '../../internal/styles/visually-hidden.css'
import './kanban.css'

interface KanbanTarget {
  columnId: string
  index: number
}

interface KanbanDropTarget extends KanbanTarget {
  offset: number
}

interface KanbanPointerSession {
  cardId: string
  cardTitle: string
  fromColumnId: string
  fromColumnTitle: string
  fromIndex: number
  activated: boolean
  cancelled: boolean
  ended: boolean
  reordered: boolean
  target: KanbanDropTarget | null
}

interface KanbanCardDragState {
  cardId: string
  cardTitle: string
  fromColumnId: string
  fromIndex: number
  lastColumnId: string
  lastIndex: number
}

interface KanbanColumnDragState {
  columnId: string
  columnTitle: string
  fromIndex: number
  lastIndex: number
  moved: boolean
}

interface KanbanTargetDescription {
  columnTitle: string
  position: number
  total: number
}

function describeTarget(
  columns: readonly KanbanColumn[],
  cardId: string,
  target: KanbanTarget,
): KanbanTargetDescription | undefined {
  const column = columns.find((candidate) => candidate.id === target.columnId)

  if (!column || !Number.isInteger(target.index)) {
    return undefined
  }

  const activeInColumn = column.cards.some((card) => card.id === cardId)
  const max = activeInColumn ? column.cards.length - 1 : column.cards.length

  if (target.index < 0 || target.index > max) {
    return undefined
  }

  return {
    columnTitle: column.title,
    position: target.index + 1,
    total: activeInColumn ? column.cards.length : column.cards.length + 1,
  }
}

function cardIdOf(card: Element | null | undefined): string | undefined {
  if (!card) {
    return undefined
  }

  const marker = card.querySelector<HTMLElement>('[data-kanban-card]')
  return marker?.dataset.kanbanCard
}

function findHandle(root: HTMLElement | null, cardId: string): HTMLButtonElement | null {
  if (!root) {
    return null
  }

  for (const card of root.querySelectorAll<HTMLElement>('.m4x-kanban__card')) {
    if (cardIdOf(card) !== cardId) {
      continue
    }

    const button = card.querySelector<HTMLButtonElement>('button')

    if (button) {
      return button
    }
  }

  return null
}

function findPointerTarget(
  root: HTMLElement | null,
  event: PointerEvent,
  activeCardId: string,
): KanbanDropTarget | null {
  if (!root) {
    return null
  }

  const columnElements = Array.from(root.querySelectorAll<HTMLElement>('[data-kanban-column]'))
    .filter((column) => !column.hasAttribute('data-collapsed'))
    .filter((column) => !column.closest('[data-collapsed]'))
  const hasColumnLayout = columnElements.some((column) => {
    const rect = column.getBoundingClientRect()
    return rect.width > 0 || rect.height > 0
  })
  let column: HTMLElement | null = null

  if (hasColumnLayout) {
    for (const candidate of columnElements) {
      const rect = candidate.getBoundingClientRect()

      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        column = candidate
        break
      }
    }
  } else if (event.target instanceof Element) {
    column = event.target.closest<HTMLElement>('[data-kanban-column]')
  }

  if (!column) {
    return null
  }

  const columnId = column.dataset.kanbanColumn

  if (!columnId) {
    return null
  }

  const columnRect = column.getBoundingClientRect()
  const cardElements = Array.from(column.querySelectorAll<HTMLElement>('.m4x-kanban__card')).filter(
    (card) => cardIdOf(card) !== activeCardId,
  )
  let index = cardElements.length

  for (let cardIndex = 0; cardIndex < cardElements.length; cardIndex += 1) {
    const card = cardElements[cardIndex]

    if (!card) {
      continue
    }

    const rect = card.getBoundingClientRect()

    if (event.clientY < rect.top + rect.height / 2) {
      index = cardIndex
      break
    }
  }

  let offset = Math.max(0, event.clientY - columnRect.top)

  if (cardElements.length > 0) {
    const lastCard = cardElements[cardElements.length - 1]
    const nextCard = cardElements[index]

    if (nextCard) {
      offset = nextCard.getBoundingClientRect().top - columnRect.top
    } else if (lastCard) {
      offset = lastCard.getBoundingClientRect().bottom - columnRect.top
    }
  }

  return { columnId, index, offset: Math.max(0, offset) }
}

function sameTarget(left: KanbanDropTarget | null, right: KanbanDropTarget | null): boolean {
  if (left === right) {
    return true
  }

  if (!left || !right) {
    return false
  }

  return (
    left.columnId === right.columnId && left.index === right.index && left.offset === right.offset
  )
}

function findColumnMove(
  columns: readonly KanbanColumn[],
  nextIds: readonly string[],
): KanbanColumnMove | undefined {
  const currentIds = columns.map((column) => column.id)

  if (nextIds.length !== currentIds.length) {
    return undefined
  }

  for (let from = 0; from < currentIds.length; from += 1) {
    const columnId = currentIds[from]

    if (!columnId) {
      continue
    }

    const index = nextIds.indexOf(columnId)

    if (index < 0 || index === from) {
      continue
    }

    const next = currentIds.filter((_, candidate) => candidate !== from)
    next.splice(index, 0, columnId)

    if (next.every((id, candidate) => id === nextIds[candidate])) {
      return { columnId, index }
    }
  }

  return undefined
}

/**
 * A board of columns with cards people move within a column or between columns. Each column is a
 * `Sortable` list, so cards can be dragged by their handle or reordered with the keyboard. Moving
 * a card to another column uses the arrow keys while it is picked up, or drag it over that column.
 * The board is controlled through `columns` or uncontrolled through `defaultColumns`.
 */
export const Kanban = forwardRef(function Kanban(
  {
    canMove,
    className,
    collapsedColumns,
    collapsible = false,
    columnEmptyState,
    columns,
    defaultCollapsedColumns,
    defaultColumns,
    disabled = false,
    emptyState,
    filter,
    noResultsState,
    onAddCard,
    onAddColumn,
    onClickCapture,
    onCollapsedColumnsChange,
    onColumnMove,
    onEditCard,
    onEditColumn,
    onMove,
    onMoveEnd,
    onMoveStart,
    onRemoveCard,
    onRemoveColumn,
    renderCard,
    searchable = false,
    searchPlaceholder,
    showCount = true,
    virtualize = false,
    ...props
  }: KanbanProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const text = useMessages(messages)
  const baseId = useId()
  const [uncontrolledColumns, setUncontrolledColumns] = useState<readonly KanbanColumn[]>(
    () => defaultColumns ?? [],
  )
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState<readonly string[]>(
    () => defaultCollapsedColumns ?? [],
  )
  const [searchValue, setSearchValue] = useState('')
  const activeColumns = columns ?? uncontrolledColumns
  const columnsRef = useRef(activeColumns)
  columnsRef.current = activeColumns
  const movable =
    !disabled && (onMove !== undefined || (columns === undefined && defaultColumns !== undefined))
  const movableRef = useRef(movable)
  movableRef.current = movable
  const columnsMovable =
    !disabled &&
    (onColumnMove !== undefined || (columns === undefined && defaultColumns !== undefined))
  const columnsMovableRef = useRef(columnsMovable)
  columnsMovableRef.current = columnsMovable
  const uncontrolledRef = useRef(columns === undefined)
  uncontrolledRef.current = columns === undefined
  const onMoveRef = useRef(onMove)
  onMoveRef.current = onMove
  const onColumnMoveRef = useRef(onColumnMove)
  onColumnMoveRef.current = onColumnMove
  const canMoveRef = useRef(canMove)
  canMoveRef.current = canMove
  const onMoveStartRef = useRef(onMoveStart)
  onMoveStartRef.current = onMoveStart
  const onMoveEndRef = useRef(onMoveEnd)
  onMoveEndRef.current = onMoveEnd
  const onCollapsedChangeRef = useRef(onCollapsedColumnsChange)
  onCollapsedChangeRef.current = onCollapsedColumnsChange
  const collapsed = collapsible ? (collapsedColumns ?? uncontrolledCollapsed) : []
  const collapsedRef = useRef(new Set(collapsed))
  collapsedRef.current = new Set(collapsed)
  const query = searchValue.trim().toLowerCase()
  const filtering = query.length > 0 || filter !== undefined
  const filteringRef = useRef(filtering)
  filteringRef.current = filtering
  const visibleColumns = activeColumns.map((column) => ({
    column,
    cards: column.cards.filter((card) => {
      if (query.length > 0 && !card.title.toLowerCase().includes(query)) {
        return false
      }

      return filter ? filter(card, column) : true
    }),
  }))
  const hasVisibleCards = visibleColumns.some(({ cards }) => cards.length > 0)
  const [announcement, setAnnouncement] = useState('')
  const [dropTarget, setDropTarget] = useState<KanbanDropTarget | null>(null)
  const [dragging, setDragging] = useState(false)
  const [focusRequest, setFocusRequest] = useState<{ cardId: string; token: number } | null>(null)
  const focusTokenRef = useRef(0)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const pointerRef = useRef<KanbanPointerSession | null>(null)
  const pointerCleanupRef = useRef<(() => void) | undefined>(undefined)
  const pointerFinishRef = useRef<
    ((cancelled: boolean, outcome?: { toColumnId: string; index: number }) => void) | undefined
  >(undefined)
  const grabbedRef = useRef<{ columnId: string; cardId: string } | null>(null)
  const keyboardCardRef = useRef<KanbanCardDragState | null>(null)
  const escapeCardRef = useRef(false)
  const suppressKeyboardCardEndRef = useRef(false)
  const grabbedColumnRef = useRef<KanbanColumnDragState | null>(null)
  const columnPointerRef = useRef<KanbanColumnDragState | null>(null)
  const escapeColumnRef = useRef(false)
  const columnPointerCancelledRef = useRef(false)
  const controllersRef = useRef(new Map<string, SortableController>())
  const ignoreReorderRef = useRef<string | null>(null)
  const suppressClickRef = useRef(false)
  const suppressClickTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref],
  )

  const requestFocus = useCallback((cardId: string) => {
    focusTokenRef.current += 1
    setFocusRequest({ cardId, token: focusTokenRef.current })
  }, [])

  useLayoutEffect(() => {
    if (!focusRequest) {
      return
    }

    const handle = findHandle(rootRef.current, focusRequest.cardId)
    handle?.focus()
    setFocusRequest(null)
  }, [focusRequest])

  useEffect(() => {
    const cancelColumnDrag = (): void => {
      if (columnPointerRef.current) {
        columnPointerCancelledRef.current = true
      }
    }

    window.addEventListener('pointercancel', cancelColumnDrag)
    return () => {
      window.removeEventListener('pointercancel', cancelColumnDrag)
    }
  }, [])

  useEffect(() => {
    if (!disabled) {
      return
    }

    const finishPointer = pointerFinishRef.current
    pointerFinishRef.current = undefined
    finishPointer?.(true)
    pointerCleanupRef.current?.()
    pointerCleanupRef.current = undefined
    pointerRef.current = null
    grabbedRef.current = null
    keyboardCardRef.current = null
    grabbedColumnRef.current = null
    columnPointerRef.current = null
    setDropTarget(null)
    setDragging(false)
  }, [disabled])

  useEffect(
    () => () => {
      pointerCleanupRef.current?.()
      clearTimeout(suppressClickTimerRef.current)
    },
    [],
  )

  function suppressNextClick(): void {
    suppressClickRef.current = true
    clearTimeout(suppressClickTimerRef.current)
    suppressClickTimerRef.current = setTimeout(() => {
      suppressClickRef.current = false
      ignoreReorderRef.current = null
      suppressClickTimerRef.current = undefined
    }, 0)
  }

  function handleRootClickCapture(event: ReactMouseEvent<HTMLDivElement>): void {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      event.preventDefault()
      event.stopPropagation()
      return
    }

    onClickCapture?.(event)
  }

  function finishCardDrag(
    state: Pick<KanbanCardDragState, 'cardId' | 'fromColumnId' | 'fromIndex'>,
    cancelled: boolean,
    outcome?: { toColumnId: string; index: number },
  ): void {
    const location = findKanbanCard(columnsRef.current, state.cardId)
    const toColumnId = cancelled
      ? state.fromColumnId
      : (outcome?.toColumnId ?? location?.column.id ?? state.fromColumnId)
    const index = cancelled
      ? state.fromIndex
      : (outcome?.index ?? location?.cardIndex ?? state.fromIndex)

    onMoveEndRef.current?.({
      kind: 'card',
      cardId: state.cardId,
      fromColumnId: state.fromColumnId,
      fromIndex: state.fromIndex,
      toColumnId,
      index,
      cancelled,
    })
  }

  function finishKeyboardCard(
    cancelled: boolean,
    outcome?: { toColumnId: string; index: number },
  ): void {
    const state = keyboardCardRef.current

    if (!state) {
      return
    }

    keyboardCardRef.current = null
    finishCardDrag(
      state,
      cancelled,
      cancelled
        ? undefined
        : (outcome ?? { toColumnId: state.lastColumnId, index: state.lastIndex }),
    )
  }

  function applyMove(move: KanbanMove): boolean {
    if (!movableRef.current) {
      return false
    }

    const current = columnsRef.current
    const next = moveKanbanCard(current, move, canMoveRef.current)

    if (next === current) {
      return false
    }

    if (uncontrolledRef.current) {
      columnsRef.current = next
      setUncontrolledColumns(next)
    }

    onMoveRef.current?.(move)
    return true
  }

  function applyColumnMove(move: KanbanColumnMove): boolean {
    if (!columnsMovableRef.current) {
      return false
    }

    const current = columnsRef.current
    const next = moveKanbanColumn(current, move)

    if (next === current) {
      return false
    }

    if (uncontrolledRef.current) {
      columnsRef.current = next
      setUncontrolledColumns(next)
    }

    onColumnMoveRef.current?.(move)
    return true
  }

  function toggleColumnCollapsed(columnId: string): void {
    if (!collapsible) {
      return
    }

    const next = collapsed.includes(columnId)
      ? collapsed.filter((candidate) => candidate !== columnId)
      : [...collapsed, columnId]

    if (collapsedColumns === undefined) {
      setUncontrolledCollapsed(next)
    }

    onCollapsedChangeRef.current?.(next)
  }

  function canDropCard(cardId: string, target: KanbanTarget): boolean {
    const source = findKanbanCard(columnsRef.current, cardId)

    if (!source) {
      return false
    }

    return isKanbanCardMoveAllowed(
      columnsRef.current,
      {
        cardId,
        fromColumnId: source.column.id,
        toColumnId: target.columnId,
        index: target.index,
      },
      canMoveRef.current,
    )
  }

  function handleColumnOrderChange(nextIds: readonly string[]): void {
    const current = columnsRef.current
    const moved = findColumnMove(current, nextIds)

    if (!moved) {
      return
    }

    const active = grabbedColumnRef.current ?? columnPointerRef.current
    const columnId = active?.columnId ?? moved.columnId
    const index = nextIds.indexOf(columnId)
    const column = current.find((candidate) => candidate.id === columnId)

    if (index < 0 || !column) {
      return
    }

    if (applyColumnMove({ columnId, index })) {
      if (grabbedColumnRef.current?.columnId === columnId) {
        grabbedColumnRef.current.lastIndex = index
      }

      if (columnPointerRef.current?.columnId === columnId) {
        columnPointerRef.current.lastIndex = index
        columnPointerRef.current.moved = true
      }

      if (!escapeColumnRef.current) {
        setAnnouncement(text.columnMoved(column.title, text.place(index + 1, nextIds.length)))
      }
    }
  }

  function handleColumnGrabChange(columnId: string | null): void {
    if (columnId === null) {
      const state = grabbedColumnRef.current
      grabbedColumnRef.current = null

      if (!state) {
        return
      }

      const cancelled = escapeColumnRef.current
      escapeColumnRef.current = false
      const changedIndex = columnsRef.current.findIndex(
        (candidate) => candidate.id === state.columnId,
      )
      let index = state.lastIndex

      if (cancelled) {
        index = state.fromIndex
      } else if (changedIndex >= 0) {
        index = changedIndex
      }

      onMoveEndRef.current?.({
        kind: 'column',
        columnId: state.columnId,
        fromIndex: state.fromIndex,
        index,
        cancelled,
      })

      if (cancelled) {
        setAnnouncement(text.columnCancelled(state.columnTitle))
      }

      return
    }

    const current = columnsRef.current
    const fromIndex = current.findIndex((candidate) => candidate.id === columnId)
    const column = current[fromIndex]

    if (fromIndex < 0 || !column) {
      return
    }

    grabbedColumnRef.current = {
      columnId,
      columnTitle: column.title,
      fromIndex,
      lastIndex: fromIndex,
      moved: false,
    }
    onMoveStartRef.current?.({ kind: 'column', columnId, fromIndex })
    setAnnouncement(text.columnPickedUp(column.title))
  }

  function handleColumnDragStart(columnId: string): void {
    const current = columnsRef.current
    const fromIndex = current.findIndex((candidate) => candidate.id === columnId)
    const column = current[fromIndex]

    if (fromIndex < 0 || !column) {
      return
    }

    columnPointerRef.current = {
      columnId,
      columnTitle: column.title,
      fromIndex,
      lastIndex: fromIndex,
      moved: false,
    }
    columnPointerCancelledRef.current = false
    onMoveStartRef.current?.({ kind: 'column', columnId, fromIndex })
    setAnnouncement(text.columnPickedUp(column.title))
  }

  function handleColumnDragEnd(columnId: string): void {
    const state = columnPointerRef.current
    columnPointerRef.current = null

    if (!state || state.columnId !== columnId) {
      return
    }

    const cancelled = columnPointerCancelledRef.current
    columnPointerCancelledRef.current = false
    const changedIndex = columnsRef.current.findIndex((candidate) => candidate.id === columnId)
    let index = state.lastIndex

    if (cancelled) {
      index = state.fromIndex
    } else if (changedIndex >= 0) {
      index = changedIndex
    }

    onMoveEndRef.current?.({
      kind: 'column',
      columnId,
      fromIndex: state.fromIndex,
      index,
      cancelled,
    })

    if (cancelled) {
      setAnnouncement(text.columnCancelled(state.columnTitle))
    }
  }

  function announceCardPosition(cardId: string, title: string): void {
    const location = findKanbanCard(columnsRef.current, cardId)

    if (!location) {
      setAnnouncement(text.cancelled(title))
      return
    }

    setAnnouncement(
      text.moved(
        title,
        location.column.title,
        text.place(location.cardIndex + 1, location.column.cards.length),
      ),
    )
  }

  function handleColumnReorder(columnId: string, nextIds: readonly string[]): void {
    if (filteringRef.current) {
      return
    }

    const currentColumns = columnsRef.current
    const column = currentColumns.find((candidate) => candidate.id === columnId)

    if (!column) {
      return
    }

    const currentIds = column.cards.map((card) => card.id)

    if (
      nextIds.length !== currentIds.length ||
      nextIds.every((id, index) => id === currentIds[index])
    ) {
      return
    }

    if (ignoreReorderRef.current === columnId) {
      return
    }

    const pointer = pointerRef.current

    if (pointer?.cancelled) {
      return
    }

    if (pointer?.target && pointer.target.columnId !== columnId) {
      return
    }

    let cardId =
      pointer?.cardId ??
      (grabbedRef.current?.columnId === columnId ? grabbedRef.current.cardId : undefined)

    if (!cardId || !currentIds.includes(cardId)) {
      cardId = nextIds.find((id, index) => currentIds[index] !== id)
    }

    if (!cardId) {
      return
    }

    const index = nextIds.indexOf(cardId)

    if (index < 0) {
      return
    }

    if (
      applyMove({
        cardId,
        fromColumnId: columnId,
        toColumnId: columnId,
        index,
      })
    ) {
      if (pointer) {
        pointer.reordered = true
        return
      }

      const state = keyboardCardRef.current

      if (state?.cardId === cardId) {
        state.lastColumnId = columnId
        state.lastIndex = index
      }

      if (!escapeCardRef.current) {
        const cardTitle = column.cards.find((card) => card.id === cardId)?.title ?? cardId
        setAnnouncement(text.moved(cardTitle, column.title, text.place(index + 1, nextIds.length)))
      }
    }
  }

  function handleColumnKeyDown(
    event: ReactKeyboardEvent<HTMLUListElement>,
    column: KanbanColumn,
  ): void {
    ignoreReorderRef.current = null

    if (!movable || filtering || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) {
      return
    }

    const grabbed = grabbedRef.current

    if (!grabbed || grabbed.columnId !== column.id) {
      return
    }

    const cardId = grabbed.cardId
    const currentColumns = columnsRef.current
    const fromColumnIndex = currentColumns.findIndex((candidate) => candidate.id === column.id)
    const location = findKanbanCard(currentColumns, cardId)

    if (fromColumnIndex < 0 || !location) {
      return
    }

    event.preventDefault()
    event.stopPropagation()

    const direction =
      (event.key === 'ArrowRight' ? 1 : -1) * (isRightToLeft(event.currentTarget) ? -1 : 1)
    let targetColumnIndex = fromColumnIndex + direction
    let nextColumn = currentColumns[targetColumnIndex]

    while (nextColumn && collapsedRef.current.has(nextColumn.id)) {
      targetColumnIndex += direction
      nextColumn = currentColumns[targetColumnIndex]
    }

    if (!nextColumn) {
      return
    }

    const index = Math.min(location.cardIndex, nextColumn.cards.length)
    const description = describeTarget(currentColumns, cardId, {
      columnId: nextColumn.id,
      index,
    })
    const release = (): void => {
      suppressKeyboardCardEndRef.current = true
      controllersRef.current.get(column.id)?.drop()
    }

    if (!description) {
      release()
      finishKeyboardCard(true)
      setAnnouncement(text.cancelled(location.card.title))
      return
    }

    if (
      applyMove({
        cardId,
        fromColumnId: location.column.id,
        toColumnId: nextColumn.id,
        index,
      })
    ) {
      release()
      finishKeyboardCard(false, { toColumnId: nextColumn.id, index })
      requestFocus(cardId)
      setAnnouncement(
        text.moved(
          location.card.title,
          description.columnTitle,
          text.place(description.position, description.total),
        ),
      )
    } else {
      release()
      finishKeyboardCard(true)
      setAnnouncement(text.cancelled(location.card.title))
    }
  }

  function handleColumnPointerDown(event: ReactPointerEvent<HTMLUListElement>): void {
    ignoreReorderRef.current = null

    if (!movable || filtering || event.button !== 0) {
      return
    }

    const target = event.target

    if (!(target instanceof Element)) {
      return
    }

    const button = target.closest('button')

    if (!button || button.closest('.m4x-kanban__card-content')) {
      return
    }

    const cardElement = button.closest<HTMLElement>('.m4x-kanban__card')

    if (!cardElement) {
      return
    }

    const cardId = cardIdOf(cardElement)
    const location = cardId ? findKanbanCard(columnsRef.current, cardId) : undefined

    if (!cardId || !location) {
      return
    }

    pointerFinishRef.current?.(true)
    pointerCleanupRef.current?.()

    const startX = event.clientX
    const startY = event.clientY
    const session: KanbanPointerSession = {
      cardId,
      cardTitle: location.card.title,
      fromColumnId: location.column.id,
      fromColumnTitle: location.column.title,
      fromIndex: location.cardIndex,
      activated: false,
      cancelled: false,
      ended: false,
      reordered: false,
      target: null,
    }
    pointerRef.current = session
    let activated = false
    let currentTarget: KanbanDropTarget | null = null

    function cleanup(): void {
      window.removeEventListener('pointermove', handleWindowPointerMove)
      window.removeEventListener('pointerup', handleWindowPointerUp)
      window.removeEventListener('pointercancel', handleWindowPointerCancel)
      window.removeEventListener('keydown', handleWindowKeyDown)

      if (pointerCleanupRef.current === cleanup) {
        pointerCleanupRef.current = undefined
      }
    }

    function finish(cancelled: boolean, outcome?: { toColumnId: string; index: number }): void {
      if (session.ended) {
        return
      }

      session.ended = true

      if (pointerFinishRef.current === finish) {
        pointerFinishRef.current = undefined
      }

      finishCardDrag(session, cancelled, outcome)
    }

    pointerFinishRef.current = finish

    function handleWindowPointerMove(pointerEvent: PointerEvent): void {
      if (!activated) {
        if (Math.hypot(pointerEvent.clientX - startX, pointerEvent.clientY - startY) < 5) {
          return
        }

        activated = true
        session.activated = true
        setDragging(true)
        onMoveStartRef.current?.({
          kind: 'card',
          cardId: session.cardId,
          fromColumnId: session.fromColumnId,
          fromIndex: session.fromIndex,
        })
        setAnnouncement(text.pickedUp(session.cardTitle, session.fromColumnTitle))
      }

      if (session.cancelled) {
        return
      }

      const candidate = findPointerTarget(rootRef.current, pointerEvent, session.cardId)
      const next = candidate && canDropCard(session.cardId, candidate) ? candidate : null
      session.target = next
      const cross = next && next.columnId !== session.fromColumnId ? next : null

      if (sameTarget(currentTarget, cross)) {
        return
      }

      const indexChanged =
        !currentTarget ||
        !cross ||
        currentTarget.columnId !== cross.columnId ||
        currentTarget.index !== cross.index

      currentTarget = cross
      setDropTarget(cross)

      if (cross && indexChanged) {
        const description = describeTarget(columnsRef.current, session.cardId, cross)

        if (description) {
          setAnnouncement(
            text.over(
              session.cardTitle,
              description.columnTitle,
              text.place(description.position, description.total),
            ),
          )
        }
      }
    }

    function handleWindowPointerUp(pointerEvent: PointerEvent): void {
      cleanup()
      pointerRef.current = null
      setDragging(false)
      setDropTarget(null)
      const target = session.target
      session.target = null

      if (!session.activated) {
        return
      }

      if (session.cancelled) {
        finish(true)
        return
      }

      if (!target) {
        pointerEvent.preventDefault()

        if (session.reordered) {
          const location = findKanbanCard(columnsRef.current, session.cardId)
          finish(
            false,
            location?.column.id === session.fromColumnId
              ? { toColumnId: location.column.id, index: location.cardIndex }
              : undefined,
          )
          announceCardPosition(session.cardId, session.cardTitle)
        } else {
          finish(true)
          setAnnouncement(text.cancelled(session.cardTitle))
        }

        return
      }

      const crossColumn = target.columnId !== session.fromColumnId

      if (!crossColumn && session.reordered) {
        const location = findKanbanCard(columnsRef.current, session.cardId)
        finish(
          false,
          location?.column.id === session.fromColumnId
            ? { toColumnId: location.column.id, index: location.cardIndex }
            : undefined,
        )
        announceCardPosition(session.cardId, session.cardTitle)
        return
      }

      pointerEvent.preventDefault()
      const description = describeTarget(columnsRef.current, session.cardId, target)
      const source = findKanbanCard(columnsRef.current, session.cardId)

      if (!description || !source) {
        finish(true)
        setAnnouncement(text.cancelled(session.cardTitle))
        return
      }

      if (crossColumn) {
        ignoreReorderRef.current = source.column.id
      }

      if (
        applyMove({
          cardId: session.cardId,
          fromColumnId: source.column.id,
          toColumnId: target.columnId,
          index: target.index,
        })
      ) {
        suppressNextClick()
        requestFocus(session.cardId)
        setAnnouncement(
          text.moved(
            session.cardTitle,
            description.columnTitle,
            text.place(description.position, description.total),
          ),
        )
        finish(false, { toColumnId: target.columnId, index: target.index })
      } else {
        ignoreReorderRef.current = null
        setAnnouncement(text.cancelled(session.cardTitle))
        finish(true)
      }
    }

    function handleWindowPointerCancel(): void {
      cleanup()
      pointerRef.current = null
      session.cancelled = true
      setDragging(false)
      setDropTarget(null)

      if (session.activated) {
        setAnnouncement(text.cancelled(session.cardTitle))
        finish(true)
      }
    }

    function handleWindowKeyDown(keyboardEvent: KeyboardEvent): void {
      if (keyboardEvent.key !== 'Escape' || session.cancelled) {
        return
      }

      if (session.activated) {
        keyboardEvent.preventDefault()
        session.cancelled = true
        setDropTarget(null)
        setAnnouncement(text.cancelled(session.cardTitle))

        if (session.reordered) {
          const location = findKanbanCard(columnsRef.current, session.cardId)

          if (location?.column.id === session.fromColumnId) {
            applyMove({
              cardId: session.cardId,
              fromColumnId: session.fromColumnId,
              toColumnId: session.fromColumnId,
              index: session.fromIndex,
            })
          }
        }

        finish(true)
      }
    }

    pointerCleanupRef.current = cleanup
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: false })
    window.addEventListener('pointerup', handleWindowPointerUp)
    window.addEventListener('pointercancel', handleWindowPointerCancel)
    window.addEventListener('keydown', handleWindowKeyDown)
  }

  function renderCardContent(card: KanbanCard, column: KanbanColumn) {
    if (renderCard) {
      return renderCard(card, column)
    }

    const hasActions = onEditCard !== undefined || onRemoveCard !== undefined

    return (
      <>
        <p className="m4x-kanban__card-title">{card.title}</p>
        {card.description ? (
          <p className="m4x-kanban__card-description">{card.description}</p>
        ) : null}
        {hasActions ? (
          <div className="m4x-kanban__card-actions">
            {onEditCard ? (
              <Button
                aria-label={text.edit(card.title)}
                className="m4x-kanban__icon-button"
                disabled={disabled}
                onClick={() => {
                  onEditCard(card, column)
                }}
                size="small"
                variant="ghost"
              >
                <Pencil aria-hidden="true" />
              </Button>
            ) : null}
            {onRemoveCard ? (
              <Button
                aria-label={text.remove(card.title)}
                className="m4x-kanban__icon-button"
                disabled={disabled}
                onClick={() => {
                  onRemoveCard(card, column)
                }}
                size="small"
                variant="ghost"
              >
                <Trash aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        ) : null}
      </>
    )
  }

  const showToolbar = searchable || onAddColumn !== undefined
  const searchLabel = searchPlaceholder ?? text.search
  const showEmptyBoard = activeColumns.length === 0
  const showNoResults = !showEmptyBoard && filtering && !hasVisibleCards
  const showColumns = !showEmptyBoard && !showNoResults

  return (
    <>
      <div
        {...props}
        ref={setRootRef}
        role="group"
        className={classNames('m4x-kanban', className)}
        data-disabled={disabled ? '' : undefined}
        data-dragging={dragging ? '' : undefined}
        data-virtualized={virtualize ? '' : undefined}
        onClickCapture={handleRootClickCapture}
      >
        {showToolbar ? (
          <div className="m4x-kanban__toolbar">
            {searchable ? (
              <div className="m4x-kanban__search">
                <Input
                  aria-label={searchLabel}
                  leadingIcon={<Search aria-hidden="true" />}
                  onChange={(event) => {
                    setSearchValue(event.target.value)
                  }}
                  placeholder={searchLabel}
                  value={searchValue}
                />
              </div>
            ) : null}
            {onAddColumn ? (
              <Button
                className="m4x-kanban__add-column"
                disabled={disabled}
                onClick={onAddColumn}
                size="small"
                variant="secondary"
              >
                <Plus aria-hidden="true" />
                {text.addColumn}
              </Button>
            ) : null}
          </div>
        ) : null}

        {showEmptyBoard ? (
          <div className="m4x-kanban__empty">
            {emptyState ?? (
              <Empty size="small">
                <Empty.Title>{text.emptyBoard}</Empty.Title>
                <Empty.Description>{text.emptyBoardDescription}</Empty.Description>
              </Empty>
            )}
          </div>
        ) : null}
        {showNoResults ? (
          <div className="m4x-kanban__empty">
            {noResultsState ?? (
              <Empty size="small">
                <Empty.Title>{text.noResults}</Empty.Title>
                <Empty.Description>{text.noResultsDescription}</Empty.Description>
              </Empty>
            )}
          </div>
        ) : null}
        {showColumns ? (
          <Sortable<string>
            announce={false}
            aria-label={text.columns}
            className="m4x-kanban__columns"
            disabled={!columnsMovable}
            onDragEnd={handleColumnDragEnd}
            onDragStart={handleColumnDragStart}
            onGrabChange={handleColumnGrabChange}
            onKeyDownCapture={(event) => {
              if (event.key === 'Escape' && grabbedColumnRef.current) {
                escapeColumnRef.current = true
              }
            }}
            onValueChange={handleColumnOrderChange}
            orientation="horizontal"
            value={activeColumns.map((column) => column.id)}
          >
            {visibleColumns.map(({ column, cards: visibleCards }, columnIndex) => {
              const titleId = `${baseId}-${String(columnIndex)}`
              const bodyId = `${titleId}-body`
              const isCollapsed = collapsible && collapsed.includes(column.id)
              const columnTarget = dropTarget?.columnId === column.id ? dropTarget : undefined
              const limitReached = column.limit !== undefined && column.cards.length >= column.limit
              const overLimit = column.limit !== undefined && column.cards.length > column.limit
              const countLabel =
                column.limit !== undefined
                  ? `${String(column.cards.length)} / ${String(column.limit)}`
                  : text.count(filtering ? visibleCards.length : column.cards.length)
              const hasColumnActions =
                collapsible || onEditColumn !== undefined || onRemoveColumn !== undefined

              return (
                <Sortable.Item
                  key={column.id}
                  className={classNames(
                    'm4x-kanban__column-item',
                    isCollapsed && 'm4x-kanban__column-item--collapsed',
                  )}
                  label={column.title}
                  value={column.id}
                >
                  <div
                    className="m4x-kanban__column"
                    data-collapsed={isCollapsed ? '' : undefined}
                    data-drop-target={columnTarget ? '' : undefined}
                    data-kanban-column={column.id}
                    data-limit-reached={limitReached ? '' : undefined}
                    data-over-limit={overLimit ? '' : undefined}
                  >
                    <div className="m4x-kanban__header">
                      <div className="m4x-kanban__heading">
                        <h3 className="m4x-kanban__title" id={titleId}>
                          {column.title}
                        </h3>
                        {showCount ? <span className="m4x-kanban__count">{countLabel}</span> : null}
                      </div>
                      {hasColumnActions ? (
                        <div className="m4x-kanban__column-actions">
                          {collapsible ? (
                            <Button
                              aria-controls={bodyId}
                              aria-expanded={!isCollapsed}
                              aria-label={
                                isCollapsed
                                  ? text.expand(column.title)
                                  : text.collapse(column.title)
                              }
                              className="m4x-kanban__icon-button"
                              onClick={() => {
                                toggleColumnCollapsed(column.id)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              {isCollapsed ? (
                                <ChevronRight aria-hidden="true" />
                              ) : (
                                <ChevronDown aria-hidden="true" />
                              )}
                            </Button>
                          ) : null}
                          {onEditColumn ? (
                            <Button
                              aria-label={text.edit(column.title)}
                              className="m4x-kanban__icon-button"
                              disabled={disabled}
                              onClick={() => {
                                onEditColumn(column)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              <Pencil aria-hidden="true" />
                            </Button>
                          ) : null}
                          {onRemoveColumn ? (
                            <Button
                              aria-label={text.remove(column.title)}
                              className="m4x-kanban__icon-button"
                              disabled={disabled}
                              onClick={() => {
                                onRemoveColumn(column)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              <Trash aria-hidden="true" />
                            </Button>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                    {columnTarget ? (
                      <div
                        aria-hidden="true"
                        className="m4x-kanban__drop"
                        style={{ insetBlockStart: columnTarget.offset }}
                      />
                    ) : null}
                    <div className="m4x-kanban__body" hidden={isCollapsed} id={bodyId}>
                      <Sortable<string>
                        ref={(controller) => {
                          if (controller) {
                            controllersRef.current.set(column.id, controller)
                          } else {
                            controllersRef.current.delete(column.id)
                          }
                        }}
                        announce={false}
                        aria-labelledby={titleId}
                        className="m4x-kanban__cards"
                        disabled={!movable || filtering}
                        onGrabChange={(value) => {
                          if (value === null) {
                            if (grabbedRef.current?.columnId === column.id) {
                              grabbedRef.current = null
                            }

                            const state = keyboardCardRef.current

                            if (state?.fromColumnId === column.id) {
                              if (suppressKeyboardCardEndRef.current) {
                                suppressKeyboardCardEndRef.current = false
                                return
                              }

                              const cancelled = escapeCardRef.current
                              escapeCardRef.current = false
                              finishKeyboardCard(cancelled)

                              if (cancelled) {
                                setAnnouncement(text.cancelled(state.cardTitle))
                              }
                            }

                            return
                          }

                          grabbedRef.current = { columnId: column.id, cardId: value }
                          const card = column.cards.find((candidate) => candidate.id === value)
                          const index = column.cards.findIndex(
                            (candidate) => candidate.id === value,
                          )
                          const title = card?.title ?? value
                          keyboardCardRef.current = {
                            cardId: value,
                            cardTitle: title,
                            fromColumnId: column.id,
                            fromIndex: index >= 0 ? index : 0,
                            lastColumnId: column.id,
                            lastIndex: index >= 0 ? index : 0,
                          }
                          onMoveStartRef.current?.({
                            kind: 'card',
                            cardId: value,
                            fromColumnId: column.id,
                            fromIndex: index >= 0 ? index : 0,
                          })
                          setAnnouncement(text.pickedUp(title, column.title))
                        }}
                        onKeyDown={(event) => {
                          handleColumnKeyDown(event, column)
                        }}
                        onKeyDownCapture={(event) => {
                          if (
                            event.key === 'Escape' &&
                            grabbedRef.current?.columnId === column.id
                          ) {
                            escapeCardRef.current = true
                          }
                        }}
                        onPointerDown={handleColumnPointerDown}
                        onValueChange={(nextIds) => {
                          handleColumnReorder(column.id, nextIds)
                        }}
                        value={visibleCards.map((card) => card.id)}
                      >
                        {visibleCards.map((card) => (
                          <Sortable.Item
                            key={card.id}
                            className="m4x-kanban__card"
                            label={card.title}
                            value={card.id}
                          >
                            <div className="m4x-kanban__card-content" data-kanban-card={card.id}>
                              {renderCardContent(card, column)}
                            </div>
                          </Sortable.Item>
                        ))}
                      </Sortable>
                      {visibleCards.length === 0 && columnEmptyState !== undefined
                        ? columnEmptyState
                        : null}
                      {visibleCards.length === 0 && columnEmptyState === undefined ? (
                        <p className="m4x-kanban__empty-column">{text.emptyColumn}</p>
                      ) : null}
                      {onAddCard ? (
                        <Button
                          aria-label={text.addCardTo(column.title)}
                          className="m4x-kanban__add-card"
                          disabled={disabled}
                          onClick={() => {
                            onAddCard(column.id)
                          }}
                          size="small"
                          variant="ghost"
                        >
                          <Plus aria-hidden="true" />
                          {text.addCard}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Sortable.Item>
              )
            })}
          </Sortable>
        ) : null}
      </div>
      <span aria-live="polite" className="m4x-kanban__status m4x-visually-hidden" role="status">
        {announcement}
      </span>
    </>
  )
})
