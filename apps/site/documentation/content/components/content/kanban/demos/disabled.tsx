import { Kanban, type KanbanColumn } from '@dotm4x/ui'

const columns: KanbanColumn[] = [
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

export default function Disabled() {
  return (
    <div style={{ width: '100%' }}>
      <Kanban aria-label="Read-only board" columns={columns} disabled />
    </div>
  )
}
