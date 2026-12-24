import type { KanbanCanMove, KanbanCard, KanbanColumn, KanbanMove } from '../types.js'

export interface KanbanCardLocation {
  card: KanbanCard
  column: KanbanColumn
  columnIndex: number
  cardIndex: number
}

/** Returns where a card sits in the columns. */
export function findKanbanCard(
  columns: readonly KanbanColumn[],
  cardId: string,
): KanbanCardLocation | undefined {
  for (const [columnIndex, column] of columns.entries()) {
    const cardIndex = column.cards.findIndex((card) => card.id === cardId)

    if (cardIndex >= 0) {
      const card = column.cards[cardIndex]

      if (card) {
        return { card, column, columnIndex, cardIndex }
      }
    }
  }

  return undefined
}

/** Returns whether a card move is valid, respects the column limit, and is accepted by `canMove`. */
export function isKanbanCardMoveAllowed(
  columns: readonly KanbanColumn[],
  move: KanbanMove,
  canMove?: KanbanCanMove,
): boolean {
  const fromColumn = columns.find((column) => column.id === move.fromColumnId)
  const toColumn = columns.find((column) => column.id === move.toColumnId)

  if (!fromColumn || !toColumn || !Number.isInteger(move.index)) {
    return false
  }

  const fromIndex = fromColumn.cards.findIndex((card) => card.id === move.cardId)

  if (fromIndex < 0) {
    return false
  }

  const sameColumn = fromColumn.id === toColumn.id
  const destinationLength = sameColumn ? toColumn.cards.length - 1 : toColumn.cards.length

  if (move.index < 0 || move.index > destinationLength) {
    return false
  }

  if (sameColumn && move.index === fromIndex) {
    return false
  }

  if (!sameColumn && toColumn.limit !== undefined && toColumn.cards.length >= toColumn.limit) {
    return false
  }

  return canMove?.(move, columns) ?? true
}

/** Returns a new board with the move applied. Invalid or no-op moves return the same columns. */
export function moveKanbanCard(
  columns: readonly KanbanColumn[],
  move: KanbanMove,
  canMove?: KanbanCanMove,
): readonly KanbanColumn[] {
  if (!isKanbanCardMoveAllowed(columns, move, canMove)) {
    return columns
  }

  const fromColumn = columns.find((column) => column.id === move.fromColumnId)
  const toColumn = columns.find((column) => column.id === move.toColumnId)
  const fromIndex = fromColumn?.cards.findIndex((card) => card.id === move.cardId) ?? -1
  const card = fromColumn?.cards[fromIndex]

  if (!fromColumn || !toColumn || !card) {
    return columns
  }

  const remaining = fromColumn.cards.filter((candidate) => candidate.id !== move.cardId)
  const movedCards = [...remaining]
  movedCards.splice(move.index, 0, card)

  if (fromColumn.id === toColumn.id) {
    return columns.map((column) =>
      column.id === fromColumn.id ? { ...column, cards: movedCards } : column,
    )
  }

  return columns.map((column) => {
    if (column.id === fromColumn.id) {
      return { ...column, cards: remaining }
    }

    if (column.id === toColumn.id) {
      const nextCards = [...column.cards]
      nextCards.splice(move.index, 0, card)
      return { ...column, cards: nextCards }
    }

    return column
  })
}

/** Returns a new board with a column moved to another position. */
export function moveKanbanColumn(
  columns: readonly KanbanColumn[],
  move: { columnId: string; index: number },
): readonly KanbanColumn[] {
  const fromIndex = columns.findIndex((column) => column.id === move.columnId)

  if (
    fromIndex < 0 ||
    !Number.isInteger(move.index) ||
    move.index < 0 ||
    move.index >= columns.length ||
    move.index === fromIndex
  ) {
    return columns
  }

  const next = [...columns]
  const [column] = next.splice(fromIndex, 1)

  if (!column) {
    return columns
  }

  next.splice(move.index, 0, column)
  return next
}

/** Returns a new board with a card added to a column. */
export function addKanbanCard(
  columns: readonly KanbanColumn[],
  columnId: string,
  card: KanbanCard,
  index?: number,
): readonly KanbanColumn[] {
  const column = columns.find((candidate) => candidate.id === columnId)

  if (!column || findKanbanCard(columns, card.id)) {
    return columns
  }

  if (column.limit !== undefined && column.cards.length >= column.limit) {
    return columns
  }

  const targetIndex = index ?? column.cards.length

  if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex > column.cards.length) {
    return columns
  }

  const nextCards = [...column.cards]
  nextCards.splice(targetIndex, 0, card)

  return columns.map((candidate) =>
    candidate.id === columnId ? { ...candidate, cards: nextCards } : candidate,
  )
}

/** Returns a new board with a card's title or description changed. */
export function updateKanbanCard(
  columns: readonly KanbanColumn[],
  cardId: string,
  changes: Partial<Pick<KanbanCard, 'title' | 'description'>>,
): readonly KanbanColumn[] {
  const location = findKanbanCard(columns, cardId)

  if (!location) {
    return columns
  }

  const nextCard: KanbanCard = { ...location.card, ...changes }

  if (
    nextCard.title === location.card.title &&
    nextCard.description === location.card.description
  ) {
    return columns
  }

  return columns.map((column) =>
    column.id === location.column.id
      ? {
          ...column,
          cards: column.cards.map((card) => (card.id === cardId ? nextCard : card)),
        }
      : column,
  )
}

/** Returns a new board without the card. */
export function removeKanbanCard(
  columns: readonly KanbanColumn[],
  cardId: string,
): readonly KanbanColumn[] {
  const location = findKanbanCard(columns, cardId)

  if (!location) {
    return columns
  }

  return columns.map((column) =>
    column.id === location.column.id
      ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
      : column,
  )
}

/** Returns a new board with a column added at an index, or at the end by default. */
export function addKanbanColumn(
  columns: readonly KanbanColumn[],
  column: KanbanColumn,
  index?: number,
): readonly KanbanColumn[] {
  if (columns.some((candidate) => candidate.id === column.id)) {
    return columns
  }

  const cardIds = new Set(columns.flatMap((candidate) => candidate.cards.map((card) => card.id)))
  const nextColumnIds = new Set<string>()

  for (const card of column.cards) {
    if (cardIds.has(card.id) || nextColumnIds.has(card.id)) {
      return columns
    }

    nextColumnIds.add(card.id)
  }

  const targetIndex = index ?? columns.length

  if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex > columns.length) {
    return columns
  }

  const next = [...columns]
  next.splice(targetIndex, 0, column)
  return next
}

/** Returns a new board with a column's title or limit changed. */
export function updateKanbanColumn(
  columns: readonly KanbanColumn[],
  columnId: string,
  changes: Partial<Pick<KanbanColumn, 'title' | 'limit'>>,
): readonly KanbanColumn[] {
  const column = columns.find((candidate) => candidate.id === columnId)

  if (!column) {
    return columns
  }

  const nextColumn: KanbanColumn = { ...column, ...changes }

  if (nextColumn.title === column.title && nextColumn.limit === column.limit) {
    return columns
  }

  return columns.map((candidate) => (candidate.id === columnId ? nextColumn : candidate))
}

/** Returns a new board without the column and its cards. */
export function removeKanbanColumn(
  columns: readonly KanbanColumn[],
  columnId: string,
): readonly KanbanColumn[] {
  if (!columns.some((column) => column.id === columnId)) {
    return columns
  }

  return columns.filter((column) => column.id !== columnId)
}
