import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Button } from '../../actions/button/index.js'

import {
  addKanbanCard,
  addKanbanColumn,
  moveKanbanCard,
  moveKanbanColumn,
  removeKanbanCard,
  removeKanbanColumn,
  updateKanbanCard,
  updateKanbanColumn,
} from './helpers/kanban.js'
import { Kanban } from './kanban.js'
import type { KanbanColumn, KanbanProps } from './types.js'

interface ExampleProps extends Omit<
  KanbanProps,
  'columns' | 'defaultColumns' | 'onMove' | 'onColumnMove'
> {
  columns: readonly KanbanColumn[]
}

function Example({ columns: initialColumns, ...props }: ExampleProps): ReactElement {
  const [columns, setColumns] = useState(initialColumns)

  return (
    <Kanban
      aria-label="Project board"
      {...props}
      columns={columns}
      onColumnMove={(move) => {
        setColumns((current) => moveKanbanColumn(current, move))
      }}
      onMove={(move) => {
        setColumns((current) => moveKanbanCard(current, move))
      }}
    />
  )
}

const columns: KanbanColumn[] = [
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

const limitedColumns: KanbanColumn[] = columns.map((column) =>
  column.id === 'doing' ? { ...column, limit: 2 } : column,
)

function RichBoard(): ReactElement {
  const [boardColumns, setBoardColumns] = useState<readonly KanbanColumn[]>(columns)

  return (
    <Kanban
      aria-label="Rich project board"
      columns={boardColumns}
      renderCard={(card) => (
        <>
          <p className="m4x-kanban__card-title">{card.title}</p>
          <p className="m4x-kanban__card-description">{card.description ?? 'No description'}</p>
          <div className="m4x-kanban__card-actions">
            <Button size="small" variant="outline">
              Open {card.title}
            </Button>
          </div>
        </>
      )}
      onColumnMove={(move) => {
        setBoardColumns((current) => moveKanbanColumn(current, move))
      }}
      onMove={(move) => {
        setBoardColumns((current) => moveKanbanCard(current, move))
      }}
    />
  )
}

function EditableBoard(): ReactElement {
  const [boardColumns, setBoardColumns] = useState<readonly KanbanColumn[]>(columns)
  const [sequence, setSequence] = useState(0)

  return (
    <Kanban
      aria-label="Editable project board"
      collapsible
      columns={boardColumns}
      onAddCard={(columnId) => {
        setSequence((value) => value + 1)
        const next = sequence + 1
        setBoardColumns((current) =>
          addKanbanCard(current, columnId, {
            id: `new-card-${String(next)}`,
            title: `New card ${String(next)}`,
            description: 'Added to the board.',
          }),
        )
      }}
      onAddColumn={() => {
        setSequence((value) => value + 1)
        const next = sequence + 1
        setBoardColumns((current) =>
          addKanbanColumn(current, {
            id: `new-column-${String(next)}`,
            title: `New column ${String(next)}`,
            cards: [],
          }),
        )
      }}
      onColumnMove={(move) => {
        setBoardColumns((current) => moveKanbanColumn(current, move))
      }}
      onEditCard={(card) => {
        setBoardColumns((current) =>
          updateKanbanCard(current, card.id, { title: `${card.title} (edited)` }),
        )
      }}
      onEditColumn={(column) => {
        setBoardColumns((current) =>
          updateKanbanColumn(current, column.id, { title: `${column.title} *` }),
        )
      }}
      onMove={(move) => {
        setBoardColumns((current) => moveKanbanCard(current, move))
      }}
      onRemoveCard={(card) => {
        setBoardColumns((current) => removeKanbanCard(current, card.id))
      }}
      onRemoveColumn={(column) => {
        setBoardColumns((current) => removeKanbanColumn(current, column.id))
      }}
    />
  )
}

function LargeBoard(): ReactElement {
  const largeColumns: KanbanColumn[] = ['Backlog', 'Design', 'Build', 'Review'].map(
    (title, columnIndex) => ({
      id: `column-${String(columnIndex)}`,
      title,
      cards: Array.from({ length: 40 }, (_, cardIndex) => ({
        id: `card-${String(columnIndex)}-${String(cardIndex)}`,
        title: `${title} task ${String(cardIndex + 1)}`,
        description: cardIndex % 2 === 0 ? 'A longer description for this card.' : undefined,
      })),
    }),
  )

  return <Example columns={largeColumns} searchable virtualize />
}

const meta = {
  title: 'Components/Content/Kanban',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A board of columns of Sortable lists, with cards people move within a column or between columns by dragging a handle or with the keyboard.',
      },
    },
  },
  args: {
    columns,
  },
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Keeps every card and column in place.',
    },
    collapsible: {
      control: 'boolean',
      description: 'Lets people collapse columns to their headers.',
    },
    searchable: {
      control: 'boolean',
      description: 'Shows a search field that filters cards by title.',
    },
    showCount: {
      control: 'boolean',
      description: 'Shows the card count or current count and limit in each column.',
    },
    virtualize: {
      control: 'boolean',
      description: 'Defers off-screen card rendering with content-visibility.',
    },
    defaultCollapsedColumns: { control: false },
    collapsedColumns: { control: false },
    renderCard: { control: false },
    filter: { control: false },
    canMove: { control: false },
    emptyState: { control: false },
    noResultsState: { control: false },
    columnEmptyState: { control: false },
    onAddCard: { control: false },
    onAddColumn: { control: false },
    onCollapsedColumnsChange: { control: false },
    onEditCard: { control: false },
    onEditColumn: { control: false },
    onMoveStart: { control: false },
    onMoveEnd: { control: false },
    onRemoveCard: { control: false },
    onRemoveColumn: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '52rem', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Drag a card by its handle to another column or position, or pick up its handle with Space and use the arrow keys. Drag a column by its handle in the header.',
      },
    },
  },
}

export const EmptyColumn: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'An empty column still accepts a card from any other column.',
      },
    },
  },
  args: {
    columns: columns.map((column) => (column.id === 'done' ? { ...column, cards: [] } : column)),
  },
}

export const Uncontrolled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'With `defaultColumns` the board keeps its moves in its own state.',
      },
    },
  },
  render: () => <Kanban aria-label="Project board" defaultColumns={columns} />,
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'While disabled, every card and column stays where it is and the handles cannot be used.',
      },
    },
  },
  args: {
    disabled: true,
  },
}

export const ColumnOrder: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Columns are a horizontal Sortable list too, so they can be dragged or moved with the keyboard.',
      },
    },
  },
}

export const Searchable: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Search filters cards by title. The board stays read-only while a filter is active.',
      },
    },
  },
  args: {
    searchable: true,
  },
}

export const Collapsible: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Columns can be collapsed to their headers, starting with any default ids.',
      },
    },
  },
  args: {
    collapsible: true,
    defaultCollapsedColumns: ['done'],
  },
}

export const RichCards: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          '`renderCard` replaces the card content. Buttons inside the content do not start a drag.',
      },
    },
  },
  render: () => <RichBoard />,
}

export const WithLimits: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'A column with `limit` refuses moves that would exceed it, and its count shows current and limit.',
      },
    },
  },
  args: {
    columns: limitedColumns,
  },
}

export const Editable: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Add, edit, and remove callbacks show controls that use the exported data helpers.',
      },
    },
  },
  render: () => <EditableBoard />,
}

export const LargeBoardVirtualized: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A large board with search and CSS render virtualization for off-screen cards.',
      },
    },
  },
  render: () => <LargeBoard />,
}

export const EmptyBoard: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A board without columns shows the default empty state, or a custom one.',
      },
    },
  },
  args: {
    columns: [],
  },
}
