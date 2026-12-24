import { Kanban, type KanbanColumn, moveKanbanCard, moveKanbanColumn } from '@dotm4x/ui'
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
    limit: 2,
    cards: [
      { id: 'screens', title: 'Draw the screens', description: 'Desktop and mobile.' },
      { id: 'icons', title: 'Refine the icons' },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [],
  },
]

export default function SearchColumns() {
  const [columns, setColumns] = useState<readonly KanbanColumn[]>(initialColumns)

  return (
    <div style={{ width: '100%' }}>
      <Kanban
        aria-label="Searchable project board"
        collapsible
        columns={columns}
        defaultCollapsedColumns={['done']}
        searchable
        onColumnMove={(move) => {
          setColumns((current) => moveKanbanColumn(current, move))
        }}
        onMove={(move) => {
          setColumns((current) => moveKanbanCard(current, move))
        }}
      />
    </div>
  )
}
