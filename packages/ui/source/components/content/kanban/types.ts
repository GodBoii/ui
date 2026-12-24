import type { HTMLAttributes, ReactNode } from 'react'

/** One card on a kanban board. */
export interface KanbanCard {
  /** Unique, stable identifier used for movement and rendering. */
  id: string
  /** Visible title, also used in announcements. */
  title: string
  /** Optional supporting content under the title. */
  description?: ReactNode | undefined
}

/** One column on a kanban board. */
export interface KanbanColumn {
  /** Unique, stable identifier used for movement and rendering. */
  id: string
  /** Visible column title, also used as its list label. */
  title: string
  /** Cards in this column, in order. */
  cards: readonly KanbanCard[]
  /** Maximum number of cards the column accepts. */
  limit?: number | undefined
}

/** A requested move of one card to a new column and position. */
export interface KanbanMove {
  /** Id of the card being moved. */
  cardId: string
  /** Id of the column the card started in. */
  fromColumnId: string
  /** Id of the column the card lands in. */
  toColumnId: string
  /** Position in the destination column after the card is placed there. */
  index: number
}

/** A requested move of one column to a new position. */
export interface KanbanColumnMove {
  /** Id of the column being moved. */
  columnId: string
  /** Position of the column after it is moved. */
  index: number
}

/** Details of a card drag that started. */
export interface KanbanCardDragStart {
  kind: 'card'
  /** Id of the dragged card. */
  cardId: string
  /** Id of the column the card started in. */
  fromColumnId: string
  /** Position of the card in its starting column. */
  fromIndex: number
}

/** Details of a column drag that started. */
export interface KanbanColumnDragStart {
  kind: 'column'
  /** Id of the dragged column. */
  columnId: string
  /** Position of the column before it moves. */
  fromIndex: number
}

/** Details of a drag that started, for a card or a column. */
export type KanbanDragStart = KanbanCardDragStart | KanbanColumnDragStart

/** Details of a card drag that ended. */
export interface KanbanCardDragEnd {
  kind: 'card'
  /** Id of the dragged card. */
  cardId: string
  /** Id of the column the card started in. */
  fromColumnId: string
  /** Position of the card before the drag. */
  fromIndex: number
  /** Id of the column the card ended in. */
  toColumnId: string
  /** Position of the card after the drag. */
  index: number
  /** Whether the drag was cancelled and the card returned to where it started. */
  cancelled: boolean
}

/** Details of a column drag that ended. */
export interface KanbanColumnDragEnd {
  kind: 'column'
  /** Id of the dragged column. */
  columnId: string
  /** Position of the column before the drag. */
  fromIndex: number
  /** Position of the column after the drag. */
  index: number
  /** Whether the drag was cancelled and the column returned to where it started. */
  cancelled: boolean
}

/** Details of a drag that ended, for a card or a column. */
export type KanbanDragEnd = KanbanCardDragEnd | KanbanColumnDragEnd

/** Decides whether a card move is allowed before it is applied. */
export type KanbanCanMove = (move: KanbanMove, columns: readonly KanbanColumn[]) => boolean

/** Props for {@link Kanban}, in addition to native `div` attributes. */
export type KanbanProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Columns in order. Passing this makes the board controlled. */
  columns?: readonly KanbanColumn[] | undefined
  /** Initial columns when the board is uncontrolled. */
  defaultColumns?: readonly KanbanColumn[] | undefined
  /** Called when a card is moved by dragging or with the keyboard. */
  onMove?: ((move: KanbanMove) => void) | undefined
  /** Called when a column is moved by dragging or with the keyboard. */
  onColumnMove?: ((move: KanbanColumnMove) => void) | undefined
  /** Called when a card or column drag starts. */
  onMoveStart?: ((event: KanbanDragStart) => void) | undefined
  /** Called when a card or column drag ends. */
  onMoveEnd?: ((event: KanbanDragEnd) => void) | undefined
  /** Decides whether a card move is allowed before it is applied. */
  canMove?: KanbanCanMove | undefined
  /**
   * Keeps every card and column in place.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the number of cards in each column, or current and limit when a limit is set.
   * @default `true`
   */
  showCount?: boolean | undefined
  /**
   * Shows a search field that filters cards by title.
   * @default `false`
   */
  searchable?: boolean | undefined
  /** Placeholder and accessible name of the search field. */
  searchPlaceholder?: string | undefined
  /** Keeps only the cards that match. The board stays read-only while a filter is active. */
  filter?: ((card: KanbanCard, column: KanbanColumn) => boolean) | undefined
  /** Replaces the default card content, such as with badges or actions. */
  renderCard?: ((card: KanbanCard, column: KanbanColumn) => ReactNode) | undefined
  /**
   * Lets people collapse columns to their headers.
   * @default `false`
   */
  collapsible?: boolean | undefined
  /** Collapsed column ids in controlled mode. */
  collapsedColumns?: readonly string[] | undefined
  /** Collapsed column ids when uncontrolled. */
  defaultCollapsedColumns?: readonly string[] | undefined
  /** Called when the collapsed columns change. */
  onCollapsedColumnsChange?: ((collapsed: readonly string[]) => void) | undefined
  /**
   * Defers rendering of off-screen cards with CSS `content-visibility`.
   * @default `false`
   */
  virtualize?: boolean | undefined
  /** Replaces the board empty state when there are no columns. */
  emptyState?: ReactNode | undefined
  /** Replaces the empty state when a search or filter matches no cards. */
  noResultsState?: ReactNode | undefined
  /** Replaces the placeholder shown in an empty column. */
  columnEmptyState?: ReactNode | undefined
  /** Shows an add-card control for each column. */
  onAddCard?: ((columnId: string) => void) | undefined
  /** Shows an edit control on each card. */
  onEditCard?: ((card: KanbanCard, column: KanbanColumn) => void) | undefined
  /** Shows a remove control on each card. */
  onRemoveCard?: ((card: KanbanCard, column: KanbanColumn) => void) | undefined
  /** Shows an add-column control above the board. */
  onAddColumn?: (() => void) | undefined
  /** Shows an edit control in each column header. */
  onEditColumn?: ((column: KanbanColumn) => void) | undefined
  /** Shows a remove control in each column header. */
  onRemoveColumn?: ((column: KanbanColumn) => void) | undefined
}
