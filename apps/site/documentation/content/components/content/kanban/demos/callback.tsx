import { Kanban, type KanbanColumn, moveKanbanCard, moveKanbanColumn, Text } from '@dotm4x/ui'
import { useState } from 'react'

const initialColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'brief',
        title: 'Write the brief',
      },
      {
        id: 'research',
        title: 'Review the research',
      },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    cards: [
      {
        id: 'screens',
        title: 'Draw the screens',
      },
    ],
  },
]

export default function Callback() {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(initialColumns)
  const [lastMove, setLastMove] = useState('Move a card to see the callback payload.')

  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)', width: '100%' }}>
      <Kanban
        aria-label="Callback board"
        columns={columns}
        onColumnMove={(move) => {
          setColumns((current) => moveKanbanColumn(current, move))
        }}
        onMove={(move) => {
          setColumns((current) => {
            return moveKanbanCard(current, move)
          })
          setLastMove(
            `Moved ${move.cardId} from ${move.fromColumnId} to ${move.toColumnId} at index ${String(move.index)}.`,
          )
        }}
      />
      <Text size="small" tone="muted">
        {lastMove}
      </Text>
    </div>
  )
}
