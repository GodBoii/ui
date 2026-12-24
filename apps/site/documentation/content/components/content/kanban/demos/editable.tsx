import {
  addKanbanCard,
  addKanbanColumn,
  Kanban,
  type KanbanColumn,
  moveKanbanCard,
  moveKanbanColumn,
  removeKanbanCard,
  removeKanbanColumn,
  updateKanbanCard,
  updateKanbanColumn,
} from '@dotm4x/ui'
import { useState } from 'react'

const initialColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      { id: 'brief', title: 'Write the brief', description: 'Goals and scope.' },
      { id: 'research', title: 'Review the research' },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    cards: [{ id: 'screens', title: 'Draw the screens' }],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [],
  },
]

export default function Editable() {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(initialColumns)
  const [sequence, setSequence] = useState(0)

  function nextId(prefix: string): string {
    const next = sequence + 1
    setSequence(next)
    return `${prefix}-${String(next)}`
  }

  return (
    <div style={{ width: '100%' }}>
      <Kanban
        aria-label="Editable project board"
        columns={columns}
        onAddCard={(columnId) => {
          const id = nextId('card')
          setColumns((current) =>
            addKanbanCard(current, columnId, {
              id,
              title: 'New card',
              description: 'Added from the board.',
            }),
          )
        }}
        onAddColumn={() => {
          const id = nextId('column')
          setColumns((current) =>
            addKanbanColumn(current, {
              id,
              title: 'New column',
              cards: [],
            }),
          )
        }}
        onColumnMove={(move) => {
          setColumns((current) => moveKanbanColumn(current, move))
        }}
        onEditCard={(card) => {
          setColumns((current) =>
            updateKanbanCard(current, card.id, { title: `${card.title} (edited)` }),
          )
        }}
        onEditColumn={(column) => {
          setColumns((current) =>
            updateKanbanColumn(current, column.id, { title: `${column.title} *` }),
          )
        }}
        onMove={(move) => {
          setColumns((current) => moveKanbanCard(current, move))
        }}
        onRemoveCard={(card) => {
          setColumns((current) => removeKanbanCard(current, card.id))
        }}
        onRemoveColumn={(column) => {
          setColumns((current) => removeKanbanColumn(current, column.id))
        }}
      />
    </div>
  )
}
