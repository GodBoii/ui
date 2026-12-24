import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  addKanbanCard,
  addKanbanColumn,
  Kanban,
  type KanbanColumn,
  type KanbanMove,
  type KanbanProps,
  moveKanbanCard,
  moveKanbanColumn,
  removeKanbanCard,
  removeKanbanColumn,
  updateKanbanCard,
  updateKanbanColumn,
} from '../../../../source/components/content/kanban/index.js'

const initialColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'a',
        title: 'Write brief',
        description: 'Scope and goals',
      },
      {
        id: 'b',
        title: 'Review research',
      },
    ],
  },
  {
    id: 'doing',
    title: 'Doing',
    cards: [
      {
        id: 'c',
        title: 'Draw screens',
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [],
  },
]

interface ExampleProps extends Omit<
  KanbanProps,
  'columns' | 'defaultColumns' | 'onMove' | 'onColumnMove'
> {
  initialColumns?: readonly KanbanColumn[] | undefined
  onColumnMove?: ((move: { columnId: string; index: number }) => void) | undefined
  onMove?: ((move: KanbanMove) => void) | undefined
}

function Example({
  initialColumns: columnsProp = initialColumns,
  onColumnMove,
  onMove,
  ...props
}: ExampleProps): ReactElement {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(columnsProp)

  return (
    <Kanban
      {...props}
      aria-label="Board"
      columns={columns}
      onColumnMove={(move) => {
        setColumns((current) => moveKanbanColumn(current, move))
        onColumnMove?.(move)
      }}
      onMove={(move) => {
        setColumns((current) => moveKanbanCard(current, move))
        onMove?.(move)
      }}
    />
  )
}

function mockRect(
  element: Element,
  rect: { left: number; top: number; width: number; height: number },
): void {
  element.getBoundingClientRect = () => ({
    x: rect.left,
    y: rect.top,
    top: rect.top,
    left: rect.left,
    right: rect.left + rect.width,
    bottom: rect.top + rect.height,
    width: rect.width,
    height: rect.height,
    toJSON: () => ({}),
  })
}

function card(container: HTMLElement, id: string): HTMLElement {
  const marker = container.querySelector<HTMLElement>(`[data-kanban-card="${id}"]`)
  const element = marker?.closest<HTMLElement>('.m4x-kanban__card')

  if (!element) {
    throw new Error(`Missing card ${id}`)
  }

  return element
}

function column(container: HTMLElement, id: string): HTMLElement {
  const element = container.querySelector<HTMLElement>(`[data-kanban-column="${id}"]`)

  if (!element) {
    throw new Error(`Missing column ${id}`)
  }

  return element
}

function handle(title: string): HTMLButtonElement {
  return screen.getByRole<HTMLButtonElement>('button', { name: `Reorder ${title}` })
}

function kanbanStatus(container: HTMLElement): HTMLElement {
  const status = container.querySelector<HTMLElement>('.m4x-kanban__status')

  if (!status) {
    throw new Error('Missing kanban status')
  }

  return status
}

function columnTitles(container: HTMLElement, id: string): (string | null | undefined)[] {
  return Array.from(column(container, id).querySelectorAll('.m4x-kanban__card-title')).map(
    (title) => title.textContent,
  )
}

function layoutBoard(container: HTMLElement): void {
  const columns = Array.from(container.querySelectorAll<HTMLElement>('[data-kanban-column]'))

  for (const [index, columnElement] of columns.entries()) {
    mockRect(columnElement, { left: index * 220, top: 0, width: 200, height: 300 })
  }

  mockRect(card(container, 'a'), { left: 10, top: 40, width: 180, height: 60 })
  mockRect(card(container, 'b'), { left: 10, top: 110, width: 180, height: 60 })
  mockRect(card(container, 'c'), { left: 230, top: 40, width: 180, height: 60 })
}

describe('Kanban', () => {
  it('renders columns as labelled Sortable lists with cards, counts, and handles', () => {
    const { container } = render(<Example />)

    const board = screen.getByRole('group', { name: 'Board' })
    expect(board).toHaveClass('m4x-kanban')

    const todo = screen.getByRole('list', { name: 'To do' })
    expect(todo).toHaveClass('m4x-kanban__cards')
    expect(within(todo).getByText('Write brief')).toBeInTheDocument()
    expect(within(todo).getByText('Scope and goals')).toBeInTheDocument()
    expect(within(todo).getByText('Review research')).toBeInTheDocument()
    expect(screen.getByText('2 cards')).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Done' })).toBeInTheDocument()
    expect(handle('Write brief')).toBeInTheDocument()
    expect(kanbanStatus(container)).toBeInTheDocument()
    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1)
  })

  it('moves a card between columns by pointer drag and calls onMove', () => {
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'c')
    const doingColumn = column(container, 'doing')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(doingColumn).toHaveAttribute('data-drop-target')
    expect(doingColumn.querySelector('.m4x-kanban__drop')).toBeInTheDocument()
    expect(kanbanStatus(container)).toHaveTextContent('Write brief over Doing, position 1 of 2')

    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMove).toHaveBeenCalledTimes(1)
    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 0,
    })
    expect(kanbanStatus(container)).toHaveTextContent('Moved Write brief to Doing, position 1 of 2')
    expect(doingColumn).not.toHaveAttribute('data-drop-target')
    expect(doingColumn.querySelector('.m4x-kanban__drop')).not.toBeInTheDocument()
    expect(
      within(screen.getByRole('list', { name: 'Doing' })).getByText('Write brief'),
    ).toBeInTheDocument()
  })

  it('reorders a card within its column through Sortable', () => {
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'b')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 20, clientY: 145, pointerId: 1 })
    fireEvent.pointerUp(target, { clientX: 20, clientY: 145, pointerId: 1 })

    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'todo',
      index: 1,
    })
    expect(columnTitles(container, 'todo')).toEqual(['Review research', 'Write brief'])
    expect(kanbanStatus(container)).toHaveTextContent('Moved Write brief to To do, position 2 of 2')
  })

  it('drops a card into an empty column', () => {
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const doneColumn = column(container, 'done')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(doneColumn, { clientX: 460, clientY: 30, pointerId: 1 })

    expect(doneColumn).toHaveAttribute('data-drop-target')
    expect(doneColumn.querySelector('.m4x-kanban__drop')).toBeInTheDocument()
    expect(kanbanStatus(container)).toHaveTextContent('Write brief over Done, position 1 of 1')

    fireEvent.pointerUp(doneColumn, { clientX: 460, clientY: 30, pointerId: 1 })

    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'done',
      index: 0,
    })
    expect(
      within(screen.getByRole('list', { name: 'Done' })).getByText('Write brief'),
    ).toBeInTheDocument()
  })

  it('cancels a pointer drag with Escape without moving the card', () => {
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'c')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })
    expect(column(container, 'doing')).toHaveAttribute('data-drop-target')

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(kanbanStatus(container)).toHaveTextContent('Cancelled moving Write brief')
    expect(column(container, 'doing')).not.toHaveAttribute('data-drop-target')

    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })
    expect(onMove).not.toHaveBeenCalled()
    expect(column(container, 'todo').querySelector('.m4x-kanban__card-title')?.textContent).toBe(
      'Write brief',
    )
  })

  it('does not pick up a card from a pointer click and suppresses the click after a drag', () => {
    const { container } = render(<Example />)
    layoutBoard(container)

    const button = handle('Write brief')
    fireEvent.pointerDown(button, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerUp(button, { clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(kanbanStatus(container)).not.toHaveTextContent('Picked up')

    fireEvent.pointerDown(button, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.pointerUp(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.click(handle('Write brief'))

    expect(handle('Write brief')).toHaveAttribute('aria-pressed', 'false')
    expect(kanbanStatus(container)).toHaveTextContent('Moved Write brief to Doing')
  })

  it('moves a picked up card to the next column with the keyboard', async () => {
    const user = userEvent.setup()
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)

    const button = handle('Write brief')
    button.focus()

    await user.keyboard(' ')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(kanbanStatus(container)).toHaveTextContent('Picked up Write brief in To do')
    expect(screen.getAllByRole('status')).toHaveLength(1)

    await user.keyboard('{ArrowRight}')
    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 0,
    })
    expect(kanbanStatus(container)).toHaveTextContent('Moved Write brief to Doing, position 1 of 2')
    expect(
      within(screen.getByRole('list', { name: 'Doing' })).getByText('Write brief'),
    ).toBeInTheDocument()
    expect(handle('Write brief')).toHaveAttribute('aria-pressed', 'false')
    expect(handle('Write brief')).toHaveFocus()
  })

  it('reorders within a column and restores with Escape using the Sortable keyboard', async () => {
    const user = userEvent.setup()
    const onMove = vi.fn()
    const { container } = render(<Example onMove={onMove} />)

    const first = handle('Write brief')
    first.focus()

    await user.keyboard(' ')
    await user.keyboard('{ArrowDown}')

    expect(onMove).toHaveBeenLastCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'todo',
      index: 1,
    })
    expect(columnTitles(container, 'todo')).toEqual(['Review research', 'Write brief'])

    await user.keyboard(' ')
    expect(handle('Write brief')).toHaveAttribute('aria-pressed', 'false')

    const moved = handle('Write brief')
    moved.focus()
    await user.keyboard(' ')
    await user.keyboard('{ArrowUp}')
    expect(columnTitles(container, 'todo')).toEqual(['Write brief', 'Review research'])
    expect(onMove).toHaveBeenLastCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'todo',
      index: 0,
    })

    await user.keyboard('{Escape}')
    expect(columnTitles(container, 'todo')).toEqual(['Review research', 'Write brief'])
    expect(onMove).toHaveBeenLastCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'todo',
      index: 1,
    })
    expect(handle('Write brief')).toHaveAttribute('aria-pressed', 'false')
  })

  it('moves to the next column with ArrowLeft in a right-to-left board', async () => {
    const user = userEvent.setup()
    const onMove = vi.fn()
    render(<Example dir="rtl" onMove={onMove} />)

    const button = handle('Write brief')
    button.focus()
    await user.keyboard(' ')
    await user.keyboard('{ArrowLeft}')

    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 0,
    })
  })

  it('keeps cards in place while disabled or read-only', () => {
    const onMove = vi.fn()
    const { container, unmount } = render(<Example disabled onMove={onMove} />)
    layoutBoard(container)

    const button = handle('Write brief')
    expect(button).toBeDisabled()
    expect(container.querySelector('.m4x-kanban')).toHaveAttribute('data-disabled')

    fireEvent.pointerDown(button, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.pointerUp(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })
    expect(onMove).not.toHaveBeenCalled()

    unmount()
    render(<Kanban aria-label="Board" columns={initialColumns} />)
    expect(handle('Write brief')).toBeDisabled()
  })
  it('reorders columns with the keyboard and reports the drag lifecycle', async () => {
    const user = userEvent.setup()
    const onColumnMove = vi.fn()
    const onMoveStart = vi.fn()
    const onMoveEnd = vi.fn()
    const { container } = render(
      <Example onColumnMove={onColumnMove} onMoveEnd={onMoveEnd} onMoveStart={onMoveStart} />,
    )

    const button = handle('To do')
    button.focus()
    await user.keyboard(' ')

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(onMoveStart).toHaveBeenCalledWith({ kind: 'column', columnId: 'todo', fromIndex: 0 })
    expect(kanbanStatus(container)).toHaveTextContent('Picked up column To do')

    await user.keyboard('{ArrowRight}')

    expect(onColumnMove).toHaveBeenCalledWith({ columnId: 'todo', index: 1 })
    expect(kanbanStatus(container)).toHaveTextContent('Moved column To do, position 2 of 3')
    expect(
      Array.from(container.querySelectorAll<HTMLElement>('[data-kanban-column]')).map(
        (column) => column.dataset.kanbanColumn,
      ),
    ).toEqual(['doing', 'todo', 'done'])

    await user.keyboard(' ')

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(onMoveEnd).toHaveBeenCalledWith({
      kind: 'column',
      columnId: 'todo',
      fromIndex: 0,
      index: 1,
      cancelled: false,
    })
  })

  it('reports card drag start and end around a pointer move', () => {
    const onMoveStart = vi.fn()
    const onMoveEnd = vi.fn()
    const { container } = render(<Example onMoveEnd={onMoveEnd} onMoveStart={onMoveStart} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'c')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMoveStart).toHaveBeenCalledWith({
      kind: 'card',
      cardId: 'a',
      fromColumnId: 'todo',
      fromIndex: 0,
    })

    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMoveEnd).toHaveBeenCalledWith({
      kind: 'card',
      cardId: 'a',
      fromColumnId: 'todo',
      fromIndex: 0,
      toColumnId: 'doing',
      index: 0,
      cancelled: false,
    })
  })

  it('reports a cancelled card drag once when Escape is pressed', () => {
    const onMoveStart = vi.fn()
    const onMoveEnd = vi.fn()
    const { container } = render(<Example onMoveEnd={onMoveEnd} onMoveStart={onMoveStart} />)
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'c')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.keyDown(window, { key: 'Escape' })
    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMoveStart).toHaveBeenCalledTimes(1)
    expect(onMoveEnd).toHaveBeenCalledTimes(1)
    expect(onMoveEnd).toHaveBeenCalledWith({
      kind: 'card',
      cardId: 'a',
      fromColumnId: 'todo',
      fromIndex: 0,
      toColumnId: 'todo',
      index: 0,
      cancelled: true,
    })
  })

  it('reports card start and end for keyboard moves', async () => {
    const user = userEvent.setup()
    const onMoveStart = vi.fn()
    const onMoveEnd = vi.fn()
    render(<Example onMoveEnd={onMoveEnd} onMoveStart={onMoveStart} />)

    const button = handle('Write brief')
    button.focus()
    await user.keyboard(' ')
    expect(onMoveStart).toHaveBeenCalledWith({
      kind: 'card',
      cardId: 'a',
      fromColumnId: 'todo',
      fromIndex: 0,
    })

    await user.keyboard('{ArrowRight}')
    expect(onMoveEnd).toHaveBeenLastCalledWith({
      kind: 'card',
      cardId: 'a',
      fromColumnId: 'todo',
      fromIndex: 0,
      toColumnId: 'doing',
      index: 0,
      cancelled: false,
    })
  })

  it('respects a column limit and marks a full column', () => {
    const onMove = vi.fn()
    const limited = initialColumns.map((column) =>
      column.id === 'doing' ? { ...column, limit: 1 } : column,
    )
    const { container } = render(<Example initialColumns={limited} onMove={onMove} />)
    layoutBoard(container)

    const doing = column(container, 'doing')
    expect(within(doing).getByText('1 / 1')).toBeInTheDocument()
    expect(doing).toHaveAttribute('data-limit-reached')

    const source = handle('Write brief')
    const target = card(container, 'c')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })
    expect(doing).not.toHaveAttribute('data-drop-target')
    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMove).not.toHaveBeenCalled()
    expect(kanbanStatus(container)).toHaveTextContent('Cancelled moving Write brief')
  })

  it('lets canMove reject moves on an uncontrolled board', () => {
    const canMove = vi.fn(() => false)
    const { container } = render(
      <Kanban aria-label="Read-only workflow" canMove={canMove} defaultColumns={initialColumns} />,
    )
    layoutBoard(container)

    const source = handle('Write brief')
    const target = card(container, 'c')

    fireEvent.pointerDown(source, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })

    expect(canMove).toHaveBeenCalled()
    expect(
      within(screen.getByRole('list', { name: 'To do' })).getByText('Write brief'),
    ).toBeInTheDocument()
    expect(kanbanStatus(container)).toHaveTextContent('Cancelled moving Write brief')
  })

  it('renders CRUD controls, calls their handlers, and ignores content buttons for dragging', () => {
    const onAddCard = vi.fn()
    const onAddColumn = vi.fn()
    const onEditCard = vi.fn()
    const onEditColumn = vi.fn()
    const onMoveStart = vi.fn()
    const onRemoveCard = vi.fn()
    const onRemoveColumn = vi.fn()
    const { container } = render(
      <Example
        onAddCard={onAddCard}
        onAddColumn={onAddColumn}
        onEditCard={onEditCard}
        onEditColumn={onEditColumn}
        onMoveStart={onMoveStart}
        onRemoveCard={onRemoveCard}
        onRemoveColumn={onRemoveColumn}
      />,
    )
    layoutBoard(container)

    const editCard = screen.getByRole('button', { name: 'Edit Write brief' })
    const target = card(container, 'c')

    fireEvent.pointerDown(editCard, { button: 0, clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(target, { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.pointerUp(target, { clientX: 240, clientY: 45, pointerId: 1 })
    expect(onMoveStart).not.toHaveBeenCalled()

    fireEvent.click(editCard)
    fireEvent.click(screen.getByRole('button', { name: 'Remove Write brief' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add card to To do' }))
    fireEvent.click(screen.getByRole('button', { name: 'Edit To do' }))
    fireEvent.click(screen.getByRole('button', { name: 'Remove To do' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add column' }))

    expect(onEditCard).toHaveBeenCalledWith(initialColumns[0]?.cards[0], initialColumns[0])
    expect(onRemoveCard).toHaveBeenCalledWith(initialColumns[0]?.cards[0], initialColumns[0])
    expect(onAddCard).toHaveBeenCalledWith('todo')
    expect(onEditColumn).toHaveBeenCalledWith(initialColumns[0])
    expect(onRemoveColumn).toHaveBeenCalledWith(initialColumns[0])
    expect(onAddColumn).toHaveBeenCalledTimes(1)
  })

  it('renders custom cards without letting their buttons start a drag', () => {
    const onMove = vi.fn()
    const onMoveStart = vi.fn()
    const { container } = render(
      <Example
        onMove={onMove}
        onMoveStart={onMoveStart}
        renderCard={(card, column) => (
          <>
            <p className="m4x-kanban__card-title">{card.title}</p>
            <button type="button">Open {column.title}</button>
          </>
        )}
      />,
    )
    layoutBoard(container)

    expect(screen.getByText('Write brief')).toBeInTheDocument()

    const action = within(card(container, 'a')).getByRole('button', { name: 'Open To do' })
    fireEvent.pointerDown(action, { clientX: 20, clientY: 50, pointerId: 1 })
    fireEvent.pointerMove(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })
    fireEvent.pointerUp(card(container, 'c'), { clientX: 240, clientY: 45, pointerId: 1 })

    expect(onMoveStart).not.toHaveBeenCalled()
    expect(onMove).not.toHaveBeenCalled()
  })

  it('searches cards by title and shows a no-results state', async () => {
    const user = userEvent.setup()
    render(<Example searchable />)

    const search = screen.getByRole('textbox', { name: 'Search cards…' })
    await user.type(search, 'brief')

    expect(
      within(screen.getByRole('list', { name: 'To do' })).getByText('Write brief'),
    ).toBeInTheDocument()
    expect(screen.queryByText('Review research')).not.toBeInTheDocument()
    expect(handle('Write brief')).toBeDisabled()
    expect(screen.getByText('1 card')).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, 'zzz')

    expect(screen.getByText('No cards match')).toBeInTheDocument()
    expect(screen.getByText('Try a different search or filter.')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'To do' })).not.toBeInTheDocument()
  })

  it('filters cards with a custom filter and keeps the board read-only', () => {
    const onMove = vi.fn()
    render(<Example filter={(card) => card.title.includes('research')} onMove={onMove} />)

    expect(screen.getByText('Review research')).toBeInTheDocument()
    expect(screen.queryByText('Write brief')).not.toBeInTheDocument()
    expect(handle('Review research')).toBeDisabled()
  })

  it('collapses columns and lets cards skip them with the keyboard', async () => {
    const user = userEvent.setup()
    const onCollapsed = vi.fn()
    const onMove = vi.fn()
    render(
      <Example
        collapsible
        defaultCollapsedColumns={['doing']}
        onCollapsedColumnsChange={onCollapsed}
        onMove={onMove}
      />,
    )

    const expand = screen.getByRole('button', { name: 'Expand Doing' })
    expect(expand).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('button', { name: 'Reorder Draw screens' })).not.toBeInTheDocument()

    fireEvent.click(expand)
    expect(onCollapsed).toHaveBeenCalledWith([])
    expect(screen.getByRole('button', { name: 'Collapse Doing' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Reorder Draw screens' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Collapse Doing' }))
    const button = handle('Write brief')
    button.focus()
    await user.keyboard(' ')
    await user.keyboard('{ArrowRight}')

    expect(onMove).toHaveBeenCalledWith({
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'done',
      index: 0,
    })
  })

  it('hides counts and marks virtualized boards', () => {
    const { container } = render(<Example showCount={false} virtualize />)

    expect(screen.queryByText('2 cards')).not.toBeInTheDocument()
    expect(container.querySelector('.m4x-kanban')).toHaveAttribute('data-virtualized')
  })

  it('renders custom empty states and a column placeholder', () => {
    const { rerender } = render(
      <Kanban
        aria-label="Empty board"
        columnEmptyState={<p>Nothing here yet</p>}
        columns={initialColumns}
      />,
    )

    expect(screen.getByText('Nothing here yet')).toBeInTheDocument()

    rerender(<Kanban aria-label="Empty board" columns={[]} />)
    expect(screen.getByText('No columns yet')).toBeInTheDocument()
    expect(screen.getByText('Add a column to start organizing cards.')).toBeInTheDocument()

    rerender(
      <Kanban aria-label="Empty board" columns={[]} emptyState={<p>Create your first column</p>} />,
    )
    expect(screen.getByText('Create your first column')).toBeInTheDocument()
  })
})

describe('moveKanbanCard', () => {
  it('returns the same columns for no-op and invalid moves', () => {
    expect(
      moveKanbanCard(initialColumns, {
        cardId: 'a',
        fromColumnId: 'todo',
        toColumnId: 'todo',
        index: 0,
      }),
    ).toBe(initialColumns)
    expect(
      moveKanbanCard(initialColumns, {
        cardId: 'a',
        fromColumnId: 'todo',
        toColumnId: 'todo',
        index: 9,
      }),
    ).toBe(initialColumns)
    expect(
      moveKanbanCard(initialColumns, {
        cardId: 'missing',
        fromColumnId: 'todo',
        toColumnId: 'doing',
        index: 0,
      }),
    ).toBe(initialColumns)
  })

  it('moves a card across columns and reorders within a column without mutating', () => {
    const across = moveKanbanCard(initialColumns, {
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 1,
    })
    expect(across.find((entry) => entry.id === 'todo')?.cards.map((entry) => entry.id)).toEqual([
      'b',
    ])
    expect(across.find((entry) => entry.id === 'doing')?.cards.map((entry) => entry.id)).toEqual([
      'c',
      'a',
    ])
    expect(initialColumns[0]?.cards.map((entry) => entry.id)).toEqual(['a', 'b'])

    const within = moveKanbanCard(initialColumns, {
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'todo',
      index: 1,
    })
    expect(within.find((entry) => entry.id === 'todo')?.cards.map((entry) => entry.id)).toEqual([
      'b',
      'a',
    ])
  })

  it('enforces limits and canMove while leaving the original columns untouched', () => {
    const limited = initialColumns.map((column) =>
      column.id === 'doing' ? { ...column, limit: 1 } : column,
    )
    const blockedByLimit = moveKanbanCard(limited, {
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 0,
    })
    expect(blockedByLimit).toBe(limited)

    const move = {
      cardId: 'a',
      fromColumnId: 'todo',
      toColumnId: 'doing',
      index: 0,
    } as const
    const canMove = vi.fn(() => false)
    expect(moveKanbanCard(initialColumns, move, canMove)).toBe(initialColumns)
    expect(canMove).toHaveBeenCalledWith(move, initialColumns)
  })
})

describe('Kanban data helpers', () => {
  it('reorders columns and returns the same array for a no-op', () => {
    const reordered = moveKanbanColumn(initialColumns, { columnId: 'done', index: 0 })
    expect(reordered.map((column) => column.id)).toEqual(['done', 'todo', 'doing'])
    expect(initialColumns.map((column) => column.id)).toEqual(['todo', 'doing', 'done'])
    expect(moveKanbanColumn(initialColumns, { columnId: 'done', index: 2 })).toBe(initialColumns)
    expect(moveKanbanColumn(initialColumns, { columnId: 'missing', index: 0 })).toBe(initialColumns)
  })

  it('adds, updates, and removes cards without mutating or duplicating ids', () => {
    const added = addKanbanCard(initialColumns, 'done', { id: 'd', title: 'Ship' })
    expect(added).not.toBe(initialColumns)
    expect(added.find((column) => column.id === 'done')?.cards.map((card) => card.id)).toEqual([
      'd',
    ])
    expect(addKanbanCard(added, 'done', { id: 'd', title: 'Duplicate' })).toBe(added)

    const updated = updateKanbanCard(added, 'd', { title: 'Shipped', description: 'Done' })
    expect(updated).not.toBe(added)
    expect(updated.find((column) => column.id === 'done')?.cards[0]).toMatchObject({
      id: 'd',
      title: 'Shipped',
      description: 'Done',
    })
    expect(updateKanbanCard(updated, 'missing', { title: 'Nope' })).toBe(updated)

    const removed = removeKanbanCard(updated, 'd')
    expect(removed).not.toBe(updated)
    expect(removed.find((column) => column.id === 'done')?.cards).toEqual([])
    expect(removeKanbanCard(removed, 'd')).toBe(removed)
  })

  it('adds, updates, and removes columns and enforces card limits on add', () => {
    const limited = updateKanbanColumn(initialColumns, 'doing', { limit: 1 })
    expect(limited).not.toBe(initialColumns)
    expect(limited.find((column) => column.id === 'doing')?.limit).toBe(1)
    expect(
      addKanbanCard(limited, 'doing', {
        id: 'd',
        title: 'Ship',
      }),
    ).toBe(limited)

    const added = addKanbanColumn(
      initialColumns,
      { id: 'later', title: 'Later', cards: [{ id: 'x', title: 'X' }] },
      1,
    )
    expect(added.map((column) => column.id)).toEqual(['todo', 'later', 'doing', 'done'])
    expect(addKanbanColumn(added, { id: 'later', title: 'Duplicate', cards: [] })).toBe(added)
    expect(
      addKanbanColumn(added, {
        id: 'other',
        title: 'Other',
        cards: [{ id: 'a', title: 'Duplicate card' }],
      }),
    ).toBe(added)

    const renamed = updateKanbanColumn(added, 'later', { title: 'Next', limit: 3 })
    expect(renamed.find((column) => column.id === 'later')).toMatchObject({
      title: 'Next',
      limit: 3,
    })
    expect(updateKanbanColumn(renamed, 'missing', { title: 'Nope' })).toBe(renamed)

    const removed = removeKanbanColumn(renamed, 'later')
    expect(removed.map((column) => column.id)).toEqual(['todo', 'doing', 'done'])
    expect(removeKanbanColumn(removed, 'later')).toBe(removed)
  })
})
