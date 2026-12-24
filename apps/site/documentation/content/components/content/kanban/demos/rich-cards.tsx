import { Button, Kanban, type KanbanColumn, Text } from '@dotm4x/ui'
import { useState } from 'react'

const columns: KanbanColumn[] = [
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

export default function RichCards() {
  const [selected, setSelected] = useState<string>('Nothing selected yet.')

  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)', width: '100%' }}>
      <Kanban
        aria-label="Rich card board"
        columns={columns}
        renderCard={(card) => (
          <>
            <p className="m4x-kanban__card-title">{card.title}</p>
            <p className="m4x-kanban__card-description">{card.description ?? 'No description'}</p>
            <div style={{ display: 'flex', marginBlockStart: 'var(--m4x-spacing-1)' }}>
              <Button
                size="small"
                variant="outline"
                onClick={() => {
                  setSelected(`Selected ${card.title}.`)
                }}
              >
                Open {card.title}
              </Button>
            </div>
          </>
        )}
      />
      <Text size="small" tone="muted">
        {selected}
      </Text>
    </div>
  )
}
