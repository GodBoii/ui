import { Kanban, type KanbanColumn, moveKanbanCard, moveKanbanColumn } from '@dotm4x/ui'
import { useState } from 'react'

const initialColumns: KanbanColumn[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    cards: [
      {
        id: 'brief',
        title: 'Write the brief',
      },
      {
        id: 'research',
        title: 'Review the research',
        description: 'Summarize what people asked for.',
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
  {
    id: 'done',
    title: 'Done',
    cards: [],
  },
]

export default function EmptyColumn() {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(initialColumns)

  return (
    <div style={{ width: '100%' }}>
      <Kanban
        aria-label="Empty column board"
        columns={columns}
        onColumnMove={(move) => {
          setColumns((current) => moveKanbanColumn(current, move))
        }}
        onMove={(move) => {
          setColumns((current) => {
            return moveKanbanCard(current, move)
          })
        }}
      />
    </div>
  )
}
