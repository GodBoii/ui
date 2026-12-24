import { Kanban, type KanbanColumn, moveKanbanCard, moveKanbanColumn } from '@dotm4x/ui'
import { useState } from 'react'

const initialColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'brief',
        title: 'Write the brief',
        description: 'Goals, scope, and open questions.',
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
        description: 'Desktop and mobile layouts.',
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      {
        id: 'kickoff',
        title: 'Kickoff',
      },
    ],
  },
]

export default function Default() {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(initialColumns)

  return (
    <div style={{ width: '100%' }}>
      <Kanban
        aria-label="Project board"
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
